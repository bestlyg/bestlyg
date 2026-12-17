# BestMemory

`best-memory` stores short text entries in a Python process and searches their contents by case-insensitive substring. Each `MemoryStore` has its own data and requires Python 3.11 or newer.

```sh
pip install best-memory
```

```python
from best_memory import MemoryStore

memory = MemoryStore()
memory.put("language", "Use Python for the example.")

assert memory.get("language") == "Use Python for the example."
assert memory.search("PYTHON") == [("language", "Use Python for the example.")]
assert memory.remove("language")
```
