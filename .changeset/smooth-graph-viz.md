---
'@plait/core': patch
'@plait/common': patch
'@plait/graph-viz': patch
---

Optimize force-atlas graph visualization: improve node spacing and spatial-indexed anti-overlap layout, support node dragging with edge auto-pan, add smooth viewport centering/zooming/fit/relayout and node hover subscription API, preserve positions with fade-in on incremental updates, add active node wave animation, and fix `BoardTransforms.moveToCenter` offset.
