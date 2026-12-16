
"""Controladores de las operaciones de canciones."""

from rest_framework import status
from rest_framework.generics import GenericAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.canciones.repositories.repositorio_canciones_orm import (
    RepositorioCancionesORM,
)
from apps.canciones.serializers.canciones_serializer import (
    CancionSerializer,
)
from apps.canciones.services.servicio_canciones import ServicioCanciones


def obtener_servicio():
    return ServicioCanciones(RepositorioCancionesORM())


class ControladorCanciones(GenericAPIView):
    serializer_class = CancionSerializer
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        canciones = obtener_servicio().listar(request.user)

        pagina = self.paginate_queryset(canciones)

        if pagina is not None:
            serializer = self.get_serializer(pagina, many=True)
            return self.get_paginated_response(serializer.data)

        serializer = self.get_serializer(canciones, many=True)
        return Response(serializer.data)

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        cancion = obtener_servicio().crear(
            serializer.validated_data,
            request.user,
        )

        return Response(
            self.get_serializer(cancion).data,
            status=status.HTTP_201_CREATED,
        )


class ControladorCancionDetalle(GenericAPIView):
    serializer_class = CancionSerializer
    permission_classes = [IsAuthenticated]

    def get(self, request, cancion_id, *args, **kwargs):
        cancion = obtener_servicio().obtener_por_id(
            cancion_id,
            request.user,
        )

        return Response(self.get_serializer(cancion).data)

    def put(self, request, cancion_id, *args, **kwargs):
        return self.actualizar(request, cancion_id, parcial=False)

    def patch(self, request, cancion_id, *args, **kwargs):
        return self.actualizar(request, cancion_id, parcial=True)

    def actualizar(self, request, cancion_id, parcial):
        servicio = obtener_servicio()

        cancion = servicio.obtener_por_id(
            cancion_id,
            request.user,
        )

        serializer = self.get_serializer(
            cancion,
            data=request.data,
            partial=parcial,
        )
        serializer.is_valid(raise_exception=True)

        cancion = servicio.actualizar(
            cancion_id,
            serializer.validated_data,
            request.user,
        )

        return Response(self.get_serializer(cancion).data)

    def delete(self, request, cancion_id, *args, **kwargs):
        obtener_servicio().eliminar(
            cancion_id,
            request.user,
        )

        return Response(status=status.HTTP_204_NO_CONTENT)
