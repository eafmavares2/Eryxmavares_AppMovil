
"""Seguridad a nivel de fila (RLS) en Supabase."""

from django.db import connections


def activar_rls_en_todas_las_tablas(sender, using="default", **kwargs):
    """Activa RLS en todas las tablas del esquema público."""

    conexion = connections[using]

    # SQLite no utiliza RLS.
    if conexion.vendor != "postgresql":
        return

    with conexion.cursor() as cursor:
        for tabla in conexion.introspection.table_names(cursor):
            nombre_seguro = conexion.ops.quote_name(tabla)

            cursor.execute(
                f"ALTER TABLE {nombre_seguro} ENABLE ROW LEVEL SECURITY"
            )
