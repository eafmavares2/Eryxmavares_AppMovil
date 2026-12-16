"""Implementación ORM del repositorio de usuarios."""

from django.contrib.auth import get_user_model

from apps.cuentas.interfaces.repositorio_usuarios import RepositorioUsuarios
from apps.nucleo.persistencia import traducir_errores


Usuario = get_user_model()


class RepositorioUsuariosORM(RepositorioUsuarios):
    """Gestiona usuarios utilizando el ORM de Django."""

    def crear(self, username, email, password):
        with traducir_errores():
            return Usuario.objects.create_user(
                username=username,
                email=email,
                password=password,
            )

    def obtener_por_username(self, username):
        with traducir_errores():
            return Usuario.objects.filter(username=username).first()

    def obtener_por_email(self, email):
        with traducir_errores():
            return Usuario.objects.filter(email=email).first()

    def existe_username(self, username):
        with traducir_errores():
            return Usuario.objects.filter(username=username).exists()

    def existe_email(self, email):
        with traducir_errores():
            return Usuario.objects.filter(email=email).exists()