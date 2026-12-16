
"""Modelo de canciones vinculadas a cada usuario."""

import uuid

from django.conf import settings
from django.db import models
from django.utils import timezone


class Cancion(models.Model):
    """Representa una canción perteneciente a un usuario."""

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )
    usuario = models.ForeignKey(
    settings.AUTH_USER_MODEL,
    on_delete=models.CASCADE,
    db_column="usuario_id",
    related_name="canciones",
)
    nombre = models.CharField(max_length=150)
    cantante = models.CharField(max_length=150)
    disco = models.CharField(max_length=150, null=True, blank=True)
    pais = models.CharField(max_length=100, null=True, blank=True)
    genero = models.CharField(max_length=100, null=True, blank=True)
    anio_lanzamiento = models.IntegerField(null=True, blank=True)
    fecha_creacion = models.DateTimeField(default=timezone.now)
    fecha_actualizacion = models.DateTimeField(default=timezone.now)

    class Meta:
        db_table = "canciones"
        managed = False
        ordering = ["-fecha_creacion"]

    def __str__(self):
        return f"{self.nombre} - {self.cantante}"
