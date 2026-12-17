# bestlyg

`bestlyg` installs `best-memory` and `best-sandbox` and exposes their APIs through one import. It requires Python 3.11 or newer.

```sh
pip install bestlyg
```

```python
from bestlyg import MemoryStore, temporary_workspace

memory = MemoryStore()
memory.put("summary", "The build passed.")

with temporary_workspace() as workspace:
    for key, text in memory.search("build"):
        workspace.write_text(f"{key}.txt", text)
    assert workspace.read_text("summary.txt") == "The build passed."
```
