# PyPI packages

| PyPI project | Python package | Source directory |
| --- | --- | --- |
| `bestlyg` | `bestlyg` | [`bestlyg/src/bestlyg`](bestlyg/src/bestlyg) |
| `best-memory` | `best_memory` | [`best-memory/src/best_memory`](best-memory/src/best_memory) |
| `best-sandbox` | `best_sandbox` | [`best-sandbox/src/best_sandbox`](best-sandbox/src/best_sandbox) |
| `bestlyg-python-template` | `bestlyg_python_template` | [`bestlyg-python-template/src/bestlyg_python_template`](bestlyg-python-template/src/bestlyg_python_template) |

Build a project from the repository root by passing its directory to `uv build`.

```sh
uv build pypi/bestlyg
uv build pypi/best-memory
uv build pypi/best-sandbox
uv build pypi/bestlyg-python-template
```

Each project's wheel and source distribution are written to its `dist/` directory.

## Trusted Publishing

Add a [pending publisher on PyPI](https://pypi.org/manage/account/publishing/) for each project supported by the GitHub workflow. `best-memory` and `best-sandbox` use the same GitHub settings.

| PyPI field | Value |
| --- | --- |
| Owner | `bestlyg` |
| Repository name | `bestlyg` |
| Workflow name | `publish-pypi.yml` |
| Environment name | `pypi` |

Once the implementation and [workflow](../.github/workflows/publish-pypi.yml) are on GitHub's default branch, open **Actions → Publish to PyPI → Run workflow** and select the package to release.

## Manual upload

Set `UV_PUBLISH_TOKEN` in your shell to the PyPI API token. Use an account-scoped token for a project's first upload and a project-scoped token for subsequent releases. This command selects both archives for `best-memory` version `0.0.1`.

```sh
uv publish pypi/best-memory/dist/best_memory-0.0.1-py3-none-any.whl \
    pypi/best-memory/dist/best_memory-0.0.1.tar.gz
```
