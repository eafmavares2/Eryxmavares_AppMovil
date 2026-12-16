
"""Excepciones compartidas por los módulos del backend."""


class ErrorAplicacion(Exception):
    """Error base para los errores propios del sistema."""

    mensaje = "Ocurrió un error en la aplicación."

    def __init__(self, mensaje=None, detalles=None):
        self.mensaje = mensaje or self.mensaje
        self.detalles = detalles or {}
        super().__init__(self.mensaje)


class ErrorValidacion(ErrorAplicacion):
    """Los datos enviados no cumplen las reglas."""

    mensaje = "Los datos enviados no son válidos."


class NoEncontrado(ErrorAplicacion):
    """El recurso solicitado no existe."""

    mensaje = "El recurso solicitado no fue encontrado."


class Conflicto(ErrorAplicacion):
    """El recurso entra en conflicto con otro existente."""

    mensaje = "El recurso ya existe o presenta un conflicto."


class ErrorPersistencia(ErrorAplicacion):
    """Ocurrió un problema al guardar o consultar información."""

    mensaje = "No fue posible acceder a la base de datos."
