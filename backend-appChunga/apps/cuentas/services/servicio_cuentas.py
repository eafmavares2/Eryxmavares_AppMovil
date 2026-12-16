"""Reglas de negocio para la gestión de cuentas."""

from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

from apps.nucleo.excepciones import ErrorValidacion


class ServicioCuentas:
    """Gestiona el registro de usuarios."""

    def __init__(self, repositorio):
        self.repositorio = repositorio

    def registrar(self, username, email, password):
        errores = {}

        username = username.strip()
        email = email.strip().lower()

        if not username:
            errores["username"] = ["El nombre de usuario es obligatorio."]

        if not email:
            errores["email"] = ["El correo electrónico es obligatorio."]

        if not password:
            errores["password"] = ["La contraseña es obligatoria."]

        if errores:
            raise ErrorValidacion(
                mensaje="Los datos enviados no son válidos.",
                detalles=errores,
            )

        if self.repositorio.existe_username(username):
            errores["username"] = [
                "Este nombre de usuario ya está registrado."
            ]

        if self.repositorio.existe_email(email):
            errores["email"] = [
                "Este correo electrónico ya está registrado."
            ]

        Usuario = get_user_model()

        usuario_temporal = Usuario(
        username=username,
        email=email,
        )

        try:
            validate_password(password, user=usuario_temporal)
        except ValidationError as error:
            errores["password"] = error.messages

        if errores:
            raise ErrorValidacion(
                mensaje="No se pudo registrar el usuario.",
                detalles=errores,
            )

        return self.repositorio.crear(
            username=username,
            email=email,
            password=password,
        )