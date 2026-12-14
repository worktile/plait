---
'@plait/graph-viz': patch
---

Fix force-atlas node double-click and pan centering interruptions: only notify zoom listeners when zoom changes, stop interrupting pure pan animations on pointerdown while still canceling on hand panning or wheel, and re-align drag start coordinates when dragging begins during a pan animation.
