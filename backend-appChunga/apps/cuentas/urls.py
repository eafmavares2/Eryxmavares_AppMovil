"""Rutas de autenticación y gestión de cuentas."""

from django.urls import path

from apps.cuentas.controllers.cuentas_controller import (
    ControladorRegistro,
    ControladorLogin,
    ControladorRefrescar,
)


urlpatterns = [
    path(
        "registro/",
        ControladorRegistro.as_view(),
        name="registro",
    ),
    path(
        "token/",
        ControladorLogin.as_view(),
        name="token_obtener",
    ),
    path(
        "token/refrescar/",
        ControladorRefrescar.as_view(),
        name="token_refrescar",
    ),
]