---
"@plait/core": patch
---

Fix `isPointInRoundRectangle` to exclude points outside the bottom-left corner arc. The y-range check in `handleLeftBottom` was inverted, so the corner cutout never applied and points outside the arc were still reported as inside.