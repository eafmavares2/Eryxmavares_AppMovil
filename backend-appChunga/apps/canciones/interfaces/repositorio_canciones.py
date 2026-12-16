
"""Contratos para las operaciones del repositorio de canciones."""

from abc import ABC, abstractmethod


class RepositorioCanciones(ABC):
    """Define las operaciones de persistencia de canciones por usuario."""

    @abstractmethod
    def listar(self, usuario):
        """Devuelve únicamente las canciones del usuario."""

    @abstractmethod
    def obtener_por_id(self, cancion_id, usuario):
        """Busca una canción perteneciente al usuario."""

    @abstractmethod
    def existe_duplicado(
        self,
        nombre,
        cantante,
        usuario,
        excluir_id=None,
    ):
        """Comprueba duplicados dentro del catálogo del usuario."""

    @abstractmethod
    def crear(self, datos):
        """Registra una canción para el usuario indicado."""

    @abstractmethod
    def actualizar(self, cancion, datos):
        """Actualiza los datos de una canción."""

    @abstractmethod
    def eliminar(self, cancion):
        """Elimina una canción."""
