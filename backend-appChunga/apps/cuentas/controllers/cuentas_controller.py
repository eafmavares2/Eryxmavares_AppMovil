"""Controladores HTTP para la gestión de cuentas."""

from rest_framework import status
from rest_framework.generics import GenericAPIView
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from apps.cuentas.repositories.repositorio_usuarios_orm import (
    RepositorioUsuariosORM,
)
from apps.cuentas.serializers.cuentas_serializer import (
    RegistroSerializer,
    UsuarioSerializer,
)
from apps.cuentas.services.servicio_cuentas import ServicioCuentas


class ControladorRegistro(GenericAPIView):
    """Controla el registro de nuevos usuarios."""

    serializer_class = RegistroSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "registro"

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        servicio = ServicioCuentas(RepositorioUsuariosORM())

        usuario = servicio.registrar(
            username=serializer.validated_data["username"],
            email=serializer.validated_data["email"],
            password=serializer.validated_data["password"],
        )

        return Response(
            UsuarioSerializer(usuario).data,
            status=status.HTTP_201_CREATED,
        )


class ControladorLogin(TokenObtainPairView):
    """Controla el inicio de sesión mediante JWT."""

    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "login"


class ControladorRefrescar(TokenRefreshView):
    """Controla la renovación de tokens JWT."""

    permission_classes = [AllowAny]
    authentication_classes = []