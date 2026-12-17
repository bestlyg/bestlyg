"""Create auto-cleaned workspaces for trusted local Python code."""

from collections.abc import Iterator
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path
from tempfile import TemporaryDirectory

__all__ = ["Workspace", "temporary_workspace"]


@dataclass(frozen=True, slots=True)
class Workspace:
    """Read and write UTF-8 text relative to a workspace directory."""

    root: Path

    def read_text(self, relative_path: str | Path) -> str:
        """Read a UTF-8 text file in the workspace."""
        return self._resolve(relative_path).read_text(encoding="utf-8")

    def write_text(self, relative_path: str | Path, text: str) -> Path:
        """Write a UTF-8 text file, creating its parent directories."""
        path = self._resolve(relative_path)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        return path

    def _resolve(self, relative_path: str | Path) -> Path:
        relative = Path(relative_path)
        root = self.root.resolve(strict=True)
        path = (root / relative).resolve()
        if relative.is_absolute() or not path.is_relative_to(root):
            raise ValueError(f"Expected a path inside the workspace: {relative_path}")
        return path


@contextmanager
def temporary_workspace() -> Iterator[Workspace]:
    """Yield a workspace whose directory is removed when the context exits."""
    with TemporaryDirectory(prefix="best-sandbox-") as path:
        yield Workspace(Path(path))
