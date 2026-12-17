# bestlyg-python-template

Generate a buildable Python project with a `pyproject.toml`, a README, and an importable example module under `src/`. The generator requires Python 3.11 or newer and has no runtime dependencies.

```sh
uvx bestlyg-python-template example-project
cd example-project
uv build
```

Use `--directory PATH` to choose the destination. The command expects a new directory and preserves existing files.
