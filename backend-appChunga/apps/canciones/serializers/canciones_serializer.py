
"""Serializadores para el catálogo de canciones."""

from rest_framework import serializers

from apps.canciones.models import Cancion


class CancionSerializer(serializers.ModelSerializer):
    """Valida y representa los datos de una canción."""

    class Meta:
        model = Cancion
        fields = [
            "id",
            "nombre",
            "cantante",
            "disco",
            "pais",
            "genero",
            "anio_lanzamiento",
            "fecha_creacion",
            "fecha_actualizacion",
        ]
        read_only_fields = [
            "id",
            "fecha_creacion",
            "fecha_actualizacion",
        ]
