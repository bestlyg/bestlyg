"""Store and search short text entries in memory."""

__all__ = ["MemoryStore"]


class MemoryStore:
    """Keep text entries keyed by name for the lifetime of this store."""

    def __init__(self) -> None:
        self._entries: dict[str, str] = {}

    def put(self, key: str, text: str) -> None:
        """Store text at ``key``, replacing any previous entry."""
        self._entries[key] = text

    def get(self, key: str) -> str | None:
        """Return the text for ``key`` or ``None`` if it is absent."""
        return self._entries.get(key)

    def remove(self, key: str) -> bool:
        """Remove ``key`` and return whether it was present."""
        return self._entries.pop(key, None) is not None

    def search(self, query: str) -> list[tuple[str, str]]:
        """Return matching ``(key, text)`` pairs in insertion order."""
        term = query.casefold()
        return [
            (key, text) for key, text in self._entries.items() if term in text.casefold()
        ]
