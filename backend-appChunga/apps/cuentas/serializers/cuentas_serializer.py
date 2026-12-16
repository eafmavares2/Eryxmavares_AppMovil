"""Serializadores para el registro y la información de cuentas."""

from django.contrib.auth import get_user_model
from django.contrib.auth.validators import UnicodeUsernameValidator

from rest_framework import serializers


Usuario = get_user_model()


class RegistroSerializer(serializers.Serializer):
    """Valida los datos recibidos para registrar una cuenta."""

    username = serializers.CharField(
        max_length=150,
        validators=[UnicodeUsernameValidator()],
    )

    email = serializers.EmailField()

    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        max_length=128,
    )


class UsuarioSerializer(serializers.ModelSerializer):
    """Expone información pública del usuario."""

    class Meta:
        model = Usuario
        fields = ["id", "username", "email"]
        read_only_fields = ["id", "username", "email"]