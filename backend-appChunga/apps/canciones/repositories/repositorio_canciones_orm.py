
"""Implementación ORM del repositorio de canciones por usuario."""

from django.db.models.functions import Lower, Trim
from django.utils import timezone

from apps.canciones.interfaces.repositorio_canciones import RepositorioCanciones
from apps.canciones.models import Cancion
from apps.nucleo.persistencia import traducir_errores


class RepositorioCancionesORM(RepositorioCanciones):

    def listar(self, usuario):
        """Lista únicamente las canciones del usuario."""
        with traducir_errores():
            return list(
                Cancion.objects.filter(usuario=usuario)
            )

    def obtener_por_id(self, cancion_id, usuario):
        """Obtiene una canción únicamente si pertenece al usuario."""
        with traducir_errores():
            return Cancion.objects.filter(
                id=cancion_id,
                usuario=usuario,
            ).first()

    def existe_duplicado(
        self,
        nombre,
        cantante,
        usuario,
        excluir_id=None,
    ):
        """Comprueba duplicados dentro del catálogo del usuario."""
        with traducir_errores():
            consulta = Cancion.objects.annotate(
                nombre_normalizado=Lower(Trim("nombre")),
                cantante_normalizado=Lower(Trim("cantante")),
            ).filter(
                nombre_normalizado=nombre.strip().lower(),
                cantante_normalizado=cantante.strip().lower(),
                usuario=usuario,
            )

            if excluir_id is not None:
                consulta = consulta.exclude(id=excluir_id)

            return consulta.exists()

    def crear(self, datos):
        """Crea una canción vinculada al usuario."""
        with traducir_errores():
            return Cancion.objects.create(**datos)

    def actualizar(self, cancion, datos):
        """Actualiza una canción."""
        with traducir_errores():
            for campo, valor in datos.items():
                setattr(cancion, campo, valor)

            cancion.fecha_actualizacion = timezone.now()
            cancion.save()

            return cancion

    def eliminar(self, cancion):
        """Elimina una canción."""
        with traducir_errores():
            cancion.delete()
