from typing import Any

from fastapi import WebSocket


class ConnectionManager:
    """
    Manages active WebSocket connections.

    Connections are stored by a unique connection ID.
    """

    def __init__(self):
        self._connections: dict[str, WebSocket] = {}

    async def connect(
        self,
        connection_id: str,
        websocket: WebSocket,
    ):
        """
        Accept and register a WebSocket connection.
        """

        if not connection_id:
            raise ValueError(
                "connection_id cannot be empty."
            )

        if websocket is None:
            raise ValueError(
                "websocket cannot be None."
            )

        await websocket.accept()

        self._connections[connection_id] = websocket

    def disconnect(
        self,
        connection_id: str,
    ) -> bool:
        """
        Remove a WebSocket connection.

        Returns:
            True if the connection existed and was removed.
        """

        if not connection_id:
            return False

        return self._connections.pop(
            connection_id,
            None,
        ) is not None

    def get_connection(
        self,
        connection_id: str,
    ) -> WebSocket | None:
        """
        Get a WebSocket connection by ID.
        """

        return self._connections.get(connection_id)

    def is_connected(
        self,
        connection_id: str,
    ) -> bool:
        """
        Check whether a connection is currently registered.
        """

        return connection_id in self._connections

    def connection_count(self) -> int:
        """
        Return the number of active connections.
        """

        return len(self._connections)

    async def send_json(
        self,
        connection_id: str,
        data: dict[str, Any],
    ) -> bool:
        """
        Send JSON data to one connected client.

        Returns:
            True if the message was sent successfully.
        """

        websocket = self.get_connection(connection_id)

        if websocket is None:
            return False

        try:
            await websocket.send_json(data)
            return True

        except Exception:
            self.disconnect(connection_id)
            return False

    async def send_text(
        self,
        connection_id: str,
        message: str,
    ) -> bool:
        """
        Send a text message to one connected client.
        """

        websocket = self.get_connection(connection_id)

        if websocket is None:
            return False

        try:
            await websocket.send_text(message)
            return True

        except Exception:
            self.disconnect(connection_id)
            return False

    async def broadcast_json(
        self,
        data: dict[str, Any],
    ):
        """
        Send JSON data to every connected client.
        """

        disconnected = []

        for connection_id, websocket in list(
            self._connections.items()
        ):
            try:
                await websocket.send_json(data)

            except Exception:
                disconnected.append(connection_id)

        for connection_id in disconnected:
            self.disconnect(connection_id)

    def get_connection_ids(self) -> list[str]:
        """
        Return all currently registered connection IDs.
        """

        return list(self._connections.keys())

    def clear(self):
        """
        Clear the connection registry.

        This does not close the WebSocket connections itself.
        """

        self._connections.clear()