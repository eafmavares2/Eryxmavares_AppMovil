
from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

from apps.nucleo.excepciones import (
    ErrorAplicacion,
    ErrorValidacion,
    NoEncontrado,
    Conflicto,
    ErrorPersistencia,
)


def manejar_errores(exc, context):
    if isinstance(exc, ErrorAplicacion):
        codigo = status.HTTP_500_INTERNAL_SERVER_ERROR

        if isinstance(exc, ErrorValidacion):
            codigo = status.HTTP_400_BAD_REQUEST
        elif isinstance(exc, NoEncontrado):
            codigo = status.HTTP_404_NOT_FOUND
        elif isinstance(exc, Conflicto):
            codigo = status.HTTP_409_CONFLICT
        elif isinstance(exc, ErrorPersistencia):
            codigo = status.HTTP_503_SERVICE_UNAVAILABLE

        return Response(
            {
                "ok": False,
                "mensaje": exc.mensaje,
                "detalles": exc.detalles,
            },
            status=codigo,
        )

    respuesta = exception_handler(exc, context)

    if respuesta is not None:
        respuesta.data = {
            "ok": False,
            "mensaje": "Ocurrió un error al procesar la solicitud.",
            "detalles": respuesta.data,
        }

    return respuesta
