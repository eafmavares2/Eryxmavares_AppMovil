
"""Reglas de negocio del catálogo de canciones por usuario."""

from rest_framework.exceptions import NotFound

from apps.nucleo.excepciones import Conflicto


class ServicioCanciones:

    def __init__(self, repositorio):
        self.repositorio = repositorio

    def listar(self, usuario):
        """Lista las canciones del usuario autenticado."""
        return self.repositorio.listar(usuario)

    def obtener_por_id(self, cancion_id, usuario):
        """Busca una canción perteneciente al usuario."""
        cancion = self.repositorio.obtener_por_id(
            cancion_id,
            usuario,
        )

        if cancion is None:
            raise NotFound("La canción solicitada no existe.")

        return cancion

    def validar_duplicado(
        self,
        nombre,
        cantante,
        usuario,
        excluir_id=None,
    ):
        """Valida duplicados dentro del catálogo del usuario."""
        if self.repositorio.existe_duplicado(
            nombre,
            cantante,
            usuario,
            excluir_id,
        ):
            raise Conflicto(
                "Ya existe una canción con ese nombre y cantante."
            )

    def crear(self, datos, usuario):
        """Crea una canción para el usuario autenticado."""
        datos = datos.copy()
        datos["nombre"] = datos["nombre"].strip()
        datos["cantante"] = datos["cantante"].strip()

        self.validar_duplicado(
            datos["nombre"],
            datos["cantante"],
            usuario,
        )

        datos["usuario"] = usuario

        return self.repositorio.crear(datos)

    def actualizar(self, cancion_id, datos, usuario):
        """Actualiza únicamente una canción del usuario."""
        cancion = self.obtener_por_id(cancion_id, usuario)

        datos = datos.copy()

        nombre = datos.get("nombre", cancion.nombre).strip()
        cantante = datos.get("cantante", cancion.cantante).strip()

        self.validar_duplicado(
            nombre,
            cantante,
            usuario,
            excluir_id=cancion.id,
        )

        if "nombre" in datos:
            datos["nombre"] = nombre

        if "cantante" in datos:
            datos["cantante"] = cantante

        return self.repositorio.actualizar(cancion, datos)

    def eliminar(self, cancion_id, usuario):
        """Elimina únicamente una canción del usuario."""
        cancion = self.obtener_por_id(cancion_id, usuario)
        self.repositorio.eliminar(cancion)
