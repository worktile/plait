---
'@plait/core': patch
---

Use `roughjs/bin/rough` instead of the bare `'roughjs'` default import in `mock-host.ts` to avoid pre-bundling `MISSING_EXPORT` errors with `roughjs@4.5.2`.
