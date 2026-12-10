---
'@plait/core': patch
'@plait/common': patch
'@plait/graph-viz': patch
---

Optimize force-atlas graph visualization: improve node spacing and spatial-indexed anti-overlap layout, support node dragging with edge auto-pan, unify smooth viewport preview/commit animations for centering/zooming/fit/relayout, preserve coordinates and refresh affected edge geometry on incremental graph updates, add unified node click/double-click/hover interaction APIs, add active node wave animation, and fix `BoardTransforms.moveToCenter` offset.
