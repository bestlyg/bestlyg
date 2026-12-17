# BestSandbox

`best-sandbox` creates temporary workspaces for scratch files in trusted Python code. The context manager removes its directory on exit, and its text helpers resolve file paths relative to the workspace. The Python process retains its normal operating system permissions. Requires Python 3.11 or newer.

```sh
pip install best-sandbox
```

```python
from best_sandbox import temporary_workspace

with temporary_workspace() as workspace:
    path = workspace.write_text("reports/summary.txt", "Completed")
    assert workspace.read_text("reports/summary.txt") == "Completed"

assert not path.exists()
```
