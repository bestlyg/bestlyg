import argparse
from contextlib import ExitStack
import keyword
from pathlib import Path
import re


def create_project(destination: Path, name: str, module_name: str) -> None:
    source = destination / "src"
    module = source / module_name
    files = {
        destination / "pyproject.toml": f'''[build-system]
requires = ["hatchling>=1.27"]
build-backend = "hatchling.build"

[project]
name = "{name}"
version = "0.0.1"
readme = "README.md"
requires-python = ">=3.11"

[tool.hatch.build.targets.wheel]
packages = ["src/{module_name}"]
''',
        destination / "README.md": f'''# {name}

Build the project with `uv build`. The package includes a `greet` example.

```python
from {module_name} import greet

print(greet("world"))
```
''',
        module / "__init__.py": '''"""An example Python package."""


def greet(name: str) -> str:
    """Return a greeting for ``name``."""
    return f"Hello, {name}!"
''',
    }

    with ExitStack() as rollback:
        for directory in (destination, source, module):
            directory.mkdir()
            rollback.callback(directory.rmdir)

        for path, content in files.items():
            with path.open("x", encoding="utf-8") as file:
                rollback.callback(path.unlink)
                file.write(content)

        rollback.pop_all()


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate a buildable Python project.")
    parser.add_argument("name", help="Python distribution name, such as example-project")
    parser.add_argument("--directory", type=Path, help="New directory for the project")
    args = parser.parse_args()

    if not re.fullmatch(r"[A-Za-z0-9](?:[A-Za-z0-9._-]*[A-Za-z0-9])?", args.name):
        parser.error("name must be a valid Python distribution name")

    name = re.sub(r"[-_.]+", "-", args.name).lower()
    module_name = name.replace("-", "_")
    if not module_name.isidentifier() or keyword.iskeyword(module_name):
        module_name = f"_{module_name}"

    destination = args.directory if args.directory is not None else Path(name)
    try:
        create_project(destination, name, module_name)
    except OSError as error:
        parser.exit(1, f"{parser.prog}: {error}\n")

    print(f"Created {destination}")


if __name__ == "__main__":
    main()
