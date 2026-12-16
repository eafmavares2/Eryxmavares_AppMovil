
"""Rutas del catálogo de canciones."""

from django.urls import path

from apps.canciones.controllers.canciones_controller import (
    ControladorCanciones,
    ControladorCancionDetalle,
)

urlpatterns = [
    path("", ControladorCanciones.as_view(), name="canciones"),
    path(
        "<uuid:cancion_id>/",
        ControladorCancionDetalle.as_view(),
        name="cancion_detalle",
    ),
]
