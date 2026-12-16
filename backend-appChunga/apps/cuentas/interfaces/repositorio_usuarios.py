"""Contratos para las operaciones de usuarios."""

from abc import ABC, abstractmethod


class RepositorioUsuarios(ABC):
    """Define las operaciones de persistencia de usuarios."""

    @abstractmethod
    def crear(self, username, email, password):
        """Registra un nuevo usuario."""

    @abstractmethod
    def obtener_por_username(self, username):
        """Busca un usuario por su nombre de usuario."""

    @abstractmethod
    def obtener_por_email(self, email):
        """Busca un usuario por su correo electrónico."""

    @abstractmethod
    def existe_username(self, username):
        """Comprueba si el nombre de usuario ya existe."""

    @abstractmethod
    def existe_email(self, email):
        """Comprueba si el correo electrónico ya existe."""