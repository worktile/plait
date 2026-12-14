---
'@plait/graph-viz': patch
---

Fix force-atlas node double-click and pan centering interruptions: only notify zoom listeners when zoom changes, defer interrupting pure pan animations until pointer movement exceeds the drag threshold, relax double-click and drag thresholds, and re-align drag start coordinates when dragging begins during a pan animation.
