# @plait/draw

## 0.94.4

## 0.94.3

### Patch Changes

-   [#1180](https://github.com/worktile/plait/pull/1180) [`7cd8715630af46c23bbf843eb4a7a7322183b7ee`](https://github.com/worktile/plait/commit/7cd8715630af46c23bbf843eb4a7a7322183b7ee) Thanks [@Xwatson](https://github.com/Xwatson)! - Move shapes and internal connectors with their swimlane during drags and keyboard nudges. Resize swimlanes together with grouped or multi-selected shapes.

    Use board coordinates for exports and viewport fitting. Match pointer hits to the visible rotated selection.

-   [#1179](https://github.com/worktile/plait/pull/1179) [`988e432392d68d3e5ad768863a845dd33ea7f033`](https://github.com/worktile/plait/commit/988e432392d68d3e5ad768863a845dd33ea7f033) Thanks [@Xwatson](https://github.com/Xwatson)! - Support inserting and deleting individual swimlane lanes with content shifting, incident line cleanup, group preservation, and element map sync before line updates.

## 0.94.2

## 0.94.1

## 0.94.0

## 0.93.4

## 0.93.3

### Patch Changes

-   [#1151](https://github.com/worktile/plait/pull/1151) [`e57a1521e95f77edebb7938cd5fb7b7d12af2ef5`](https://github.com/worktile/plait/commit/e57a1521e95f77edebb7938cd5fb7b7d12af2ef5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - restore table cell resize origin and add isEqualData for base data comparisons

-   [#1157](https://github.com/worktile/plait/pull/1157) [`ec7593d71569ab868cd2d85fc93172ed3eb7dc39`](https://github.com/worktile/plait/commit/ec7593d71569ab868cd2d85fc93172ed3eb7dc39) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - keep swimlane cells ordered after adding or removing rows and columns

-   [#1153](https://github.com/worktile/plait/pull/1153) [`19150e8b816b6a270949c0152edb752a7382a61d`](https://github.com/worktile/plait/commit/19150e8b816b6a270949c0152edb752a7382a61d) Thanks [@nightt5879](https://github.com/nightt5879)! - prevent active tools from handling Space panning gestures

## 0.93.2

### Patch Changes

-   [`d264796e3d4fd541f0b132a5007b27638cbac00e`](https://github.com/worktile/plait/commit/d264796e3d4fd541f0b132a5007b27638cbac00e) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - render fill as none when fill is transparent

## 0.93.1

## 0.93.0

### Minor Changes

-   [`983b4158099ed1e68815e3870eaa0a9c200dfbaf`](https://github.com/worktile/plait/commit/983b4158099ed1e68815e3870eaa0a9c200dfbaf) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - getOneHitElement support hitPoint

## 0.92.3

### Patch Changes

-   [#1136](https://github.com/worktile/plait/pull/1136) [`3c383b538f75bf60631fb37e11505bd847ad0535`](https://github.com/worktile/plait/commit/3c383b538f75bf60631fb37e11505bd847ad0535) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix multiple points align problem
    fix straight line points align problem
    fix connector point align problem

## 0.92.2

### Patch Changes

-   [#1134](https://github.com/worktile/plait/pull/1134) [`2b527e1ecabd57af8734947fa8fd38860cd20957`](https://github.com/worktile/plait/commit/2b527e1ecabd57af8734947fa8fd38860cd20957) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - need to prevent dblClick when enter text editing, will fix the issue mentioned in https://github.com/plait-board/drawnix/issues/364

    when line element is on other elements will double click the line will trigger both line and the bottom shape enter editing state

-   [#1135](https://github.com/worktile/plait/pull/1135) [`b3ecf77a98b0f1bd0d400d8e82b8279449a50ef9`](https://github.com/worktile/plait/commit/b3ecf77a98b0f1bd0d400d8e82b8279449a50ef9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support movingPoint align to neighbor point when resize or create arrow line

    remove alignPoints handing on hitElement is undefined since it has been handled in before

    add some notes arrow line align

## 0.92.1

## 0.92.0

### Minor Changes

-   [#1129](https://github.com/worktile/plait/pull/1129) [`76e419d4fda3d836fdb6177ceb12cc5b0d617e74`](https://github.com/worktile/plait/commit/76e419d4fda3d836fdb6177ceb12cc5b0d617e74) Thanks [@HandsomeButterball](https://github.com/HandsomeButterball)! - upgrade angular v20

### Patch Changes

-   [#1132](https://github.com/worktile/plait/pull/1132) [`197ae369c2848a91c90aceaf8b9ec8e5bcd66509`](https://github.com/worktile/plait/commit/197ae369c2848a91c90aceaf8b9ec8e5bcd66509) Thanks [@minlovehua](https://github.com/minlovehua)! - fix export issue

## 0.92.0-next.2

### Patch Changes

-   [#1132](https://github.com/worktile/plait/pull/1132) [`197ae369c2848a91c90aceaf8b9ec8e5bcd66509`](https://github.com/worktile/plait/commit/197ae369c2848a91c90aceaf8b9ec8e5bcd66509) Thanks [@minlovehua](https://github.com/minlovehua)! - fix export issue

## 0.92.0-next.1

## 0.92.0-next.0

### Minor Changes

-   [#1129](https://github.com/worktile/plait/pull/1129) [`76e419d4fda3d836fdb6177ceb12cc5b0d617e74`](https://github.com/worktile/plait/commit/76e419d4fda3d836fdb6177ceb12cc5b0d617e74) Thanks [@HandsomeButterball](https://github.com/HandsomeButterball)! - upgrade angular v20

## 0.91.0

## 0.90.1

## 0.90.0

## 0.89.2

### Patch Changes

-   [#1113](https://github.com/worktile/plait/pull/1113) [`11ec882fb236155aa36438d84d61cbfb7736320a`](https://github.com/worktile/plait/commit/11ec882fb236155aa36438d84d61cbfb7736320a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - compatible interaction with touch device, select end when start text editing on touch device

## 0.89.1

## 0.89.0

## 0.88.1

### Patch Changes

-   [#1101](https://github.com/worktile/plait/pull/1101) [`37c2c6d9889fc003fc0331d33e46af7a9673cab2`](https://github.com/worktile/plait/commit/37c2c6d9889fc003fc0331d33e46af7a9673cab2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix text occur overflow

## 0.88.0

### Minor Changes

-   [#1097](https://github.com/worktile/plait/pull/1097) [`e646c54bb90e2cf4519a3a098039b35e2d9eff4b`](https://github.com/worktile/plait/commit/e646c54bb90e2cf4519a3a098039b35e2d9eff4b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - calculating text width by correct max width

## 0.87.0

### Minor Changes

-   [#1085](https://github.com/worktile/plait/pull/1085) [`a54fc193165b94a4bb14043d96f8a94464f82387`](https://github.com/worktile/plait/commit/a54fc193165b94a4bb14043d96f8a94464f82387) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove textHeigh for all draw elements and calculate and cache textHeight for them on using

### Patch Changes

-   [#1093](https://github.com/worktile/plait/pull/1093) [`f72bb38b7bffe76be51eb13ee515539be26a47b9`](https://github.com/worktile/plait/commit/f72bb38b7bffe76be51eb13ee515539be26a47b9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix: table row height not update when text height is greater than row height

## 0.87.0-next.1

### Patch Changes

-   [#1093](https://github.com/worktile/plait/pull/1093) [`f72bb38b7bffe76be51eb13ee515539be26a47b9`](https://github.com/worktile/plait/commit/f72bb38b7bffe76be51eb13ee515539be26a47b9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix: table row height not update when text height is greater than row height

-   [#1091](https://github.com/worktile/plait/pull/1091) [`2f2eaef8ae2130d067f9216608853fc064a787be`](https://github.com/worktile/plait/commit/2f2eaef8ae2130d067f9216608853fc064a787be) Thanks [@NaoCoding](https://github.com/NaoCoding)! - making the insertElement will not change the state of pointer and select the element just created

## 0.87.0-next.0

### Minor Changes

-   [#1085](https://github.com/worktile/plait/pull/1085) [`a54fc193165b94a4bb14043d96f8a94464f82387`](https://github.com/worktile/plait/commit/a54fc193165b94a4bb14043d96f8a94464f82387) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove textHeigh for all draw elements and calculate and cache textHeight for them on using

## 0.86.1

## 0.86.0

## 0.85.0

## 0.84.0

## 0.83.1

### Patch Changes

-   [#1075](https://github.com/worktile/plait/pull/1075) [`67cac99176fa8d2540b9ac20cc623e6346ec327d`](https://github.com/worktile/plait/commit/67cac99176fa8d2540b9ac20cc623e6346ec327d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve hover to preview and click to commit(prevent text and swimlane)

## 0.83.0

### Minor Changes

-   [`86b676d13109f81f3fe51afde5ff11bf836f0119`](https://github.com/worktile/plait/commit/86b676d13109f81f3fe51afde5ff11bf836f0119) Thanks [@luBenWei-55kai](https://github.com/luBenWei-55kai)! - support hover the handle of selected element to preview elements and click to commit elements

-   [#1073](https://github.com/worktile/plait/pull/1073) [`34f5a6b32955248d97d52fda5516cafb5090efc5`](https://github.com/worktile/plait/commit/34f5a6b32955248d97d52fda5516cafb5090efc5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract point-placement to common package
    optimize flowchart's hover to preview and click to commit function

## 0.82.0

### Minor Changes

-   [#1069](https://github.com/worktile/plait/pull/1069) [`3b9f67eb8aee466aa2a3c9b6c0f08f302dea93a6`](https://github.com/worktile/plait/commit/3b9f67eb8aee466aa2a3c9b6c0f08f302dea93a6) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - measureElement need assign board as first param to cache canvas dom element
    refactor mind node more function

-   [#1063](https://github.com/worktile/plait/pull/1063) [`57e2d42b0bad63bd61b86c1a918654184fcc84c1`](https://github.com/worktile/plait/commit/57e2d42b0bad63bd61b86c1a918654184fcc84c1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - bump slate into 0.117.2 and slate-angular into 19.1.0-next.3

## 0.82.0-next.0

### Minor Changes

-   [#1063](https://github.com/worktile/plait/pull/1063) [`57e2d42b0bad63bd61b86c1a918654184fcc84c1`](https://github.com/worktile/plait/commit/57e2d42b0bad63bd61b86c1a918654184fcc84c1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - bump slate into 0.117.2 and slate-angular into 19.1.0-next.3

## 0.81.3

## 0.81.2

## 0.81.1

### Patch Changes

-   [`a659fb01b12c257e3b4e7556f11274122910d98f`](https://github.com/worktile/plait/commit/a659fb01b12c257e3b4e7556f11274122910d98f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add merging on rotating

## 0.81.0

### Minor Changes

-   [`44b8138fc06c79e17ba62df6f1cf613ec21fbdd7`](https://github.com/worktile/plait/commit/44b8138fc06c79e17ba62df6f1cf613ec21fbdd7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct getSolidElements method

## 0.80.0

## 0.79.1

## 0.79.0

## 0.78.2

### Patch Changes

-   [#1057](https://github.com/worktile/plait/pull/1057) [`5c889a1185ba0f0ca090c418016f16a8e85f2836`](https://github.com/worktile/plait/commit/5c889a1185ba0f0ca090c418016f16a8e85f2836) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - export getHitConnectionFromConnectionPoint method in @plait/draw
    optimize the selection logic in group scene

## 0.78.1

## 0.78.0

### Minor Changes

-   [#1052](https://github.com/worktile/plait/pull/1052) [`688cf253feea7902690af40ded129bd83a4469a7`](https://github.com/worktile/plait/commit/688cf253feea7902690af40ded129bd83a4469a7) Thanks [@minlovehua](https://github.com/minlovehua)! - bump angular into v19.x

## 0.78.0-next.0

### Minor Changes

-   [`af24487d0cb31303c8600aae655f5825e4c9e918`](https://github.com/worktile/plait/commit/af24487d0cb31303c8600aae655f5825e4c9e918) Thanks [@minlovehua](https://github.com/minlovehua)! - bump angular into v19.x

## 0.77.3

### Patch Changes

-   [#1046](https://github.com/worktile/plait/pull/1046) [`f511044e084a0a9620ec5d2ce49aa0f73ae03c59`](https://github.com/worktile/plait/commit/f511044e084a0a9620ec5d2ce49aa0f73ae03c59) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix the image layer issue on export as image
    fix hitting check issue for multiple image

## 0.77.2

## 0.77.1

## 0.77.0

### Patch Changes

-   [#1034](https://github.com/worktile/plait/pull/1034) [`8506a92a320e799f6338d42261491b3b581b9d97`](https://github.com/worktile/plait/commit/8506a92a320e799f6338d42261491b3b581b9d97) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix resize handles repeated issue, fix table resize check area issue

-   [#1034](https://github.com/worktile/plait/pull/1034) [`70e2b67e12b101bfc788cac41a2954077ae6d699`](https://github.com/worktile/plait/commit/70e2b67e12b101bfc788cac41a2954077ae6d699) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix table element isHit handle warning

## 0.76.0

## 0.75.0

### Minor Changes

-   [#1010](https://github.com/worktile/plait/pull/1010) [`26973adcd4eda7143649e9b97b5a14e7628bd264`](https://github.com/worktile/plait/commit/26973adcd4eda7143649e9b97b5a14e7628bd264) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support to hit the could'stroke precisely

-   [#1003](https://github.com/worktile/plait/pull/1003) [`37abf30a4f600db68d2e804d851328e9453e953f`](https://github.com/worktile/plait/commit/37abf30a4f600db68d2e804d851328e9453e953f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - refactor vector line creating plugin

-   [#1002](https://github.com/worktile/plait/pull/1002) [`95947209ecea26c7686f037a0e364e8d5403e0a2`](https://github.com/worktile/plait/commit/95947209ecea26c7686f037a0e364e8d5403e0a2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - isHitDrawElement support isStrict mode to match dblClick editing scene(isStrict is false)

-   [#1022](https://github.com/worktile/plait/pull/1022) [`e7fcaa9e926cc4f639aad4512bc24ec3628c10ca`](https://github.com/worktile/plait/commit/e7fcaa9e926cc4f639aad4512bc24ec3628c10ca) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve component、package、noteCurlyLeft、noteCurlyRight、Actor、Assembly、RequiredInterface、Deletion and so on draw and getNearestPoint logic #1008

### Patch Changes

-   [#1004](https://github.com/worktile/plait/pull/1004) [`69b8602335005173417d0ca544bba9951b398052`](https://github.com/worktile/plait/commit/69b8602335005173417d0ca544bba9951b398052) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - prevent vector line resize handles

-   [#999](https://github.com/worktile/plait/pull/999) [`9ce99cab038f47e6aa10a023c508612da7593354`](https://github.com/worktile/plait/commit/9ce99cab038f47e6aa10a023c508612da7593354) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename isDrawElementClosed to isClosedDrawElement and add isDrawElement condition
    rename isCustomGeometryClosed to isClosedCustomGeometry

-   [#1012](https://github.com/worktile/plait/pull/1012) [`fd5bca5be7d8a766833e4cc6330a1144e9e1d623`](https://github.com/worktile/plait/commit/fd5bca5be7d8a766833e4cc6330a1144e9e1d623) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - clear selected elements when enter arrow line auto complete mode

-   [#1023](https://github.com/worktile/plait/pull/1023) [`a181c47de84345a5dbb50bcedd3cd1a195fec243`](https://github.com/worktile/plait/commit/a181c47de84345a5dbb50bcedd3cd1a195fec243) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix table hit issue and geometry can not hitting when drag selection at left edge

## 0.75.0-next.9

### Patch Changes

-   [#1012](https://github.com/worktile/plait/pull/1012) [`fd5bca5be7d8a766833e4cc6330a1144e9e1d623`](https://github.com/worktile/plait/commit/fd5bca5be7d8a766833e4cc6330a1144e9e1d623) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - clear selected elements when enter arrow line auto complete mode

## 0.75.0-next.8

### Minor Changes

-   [#1010](https://github.com/worktile/plait/pull/1010) [`26973adcd4eda7143649e9b97b5a14e7628bd264`](https://github.com/worktile/plait/commit/26973adcd4eda7143649e9b97b5a14e7628bd264) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support to hit the could'stroke precisely

## 0.75.0-next.7

## 0.75.0-next.6

## 0.75.0-next.5

## 0.75.0-next.4

## 0.75.0-next.3

## 0.75.0-next.2

## 0.75.0-next.1

## 0.75.0-next.0

### Minor Changes

-   [#1003](https://github.com/worktile/plait/pull/1003) [`37abf30a4f600db68d2e804d851328e9453e953f`](https://github.com/worktile/plait/commit/37abf30a4f600db68d2e804d851328e9453e953f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - refactor vector line creating plugin

-   [#1002](https://github.com/worktile/plait/pull/1002) [`95947209ecea26c7686f037a0e364e8d5403e0a2`](https://github.com/worktile/plait/commit/95947209ecea26c7686f037a0e364e8d5403e0a2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - isHitDrawElement support isStrict mode to match dblClick editing scene(isStrict is false)

### Patch Changes

-   [#1004](https://github.com/worktile/plait/pull/1004) [`69b8602335005173417d0ca544bba9951b398052`](https://github.com/worktile/plait/commit/69b8602335005173417d0ca544bba9951b398052) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - prevent vector line resize handles

-   [#999](https://github.com/worktile/plait/pull/999) [`9ce99cab038f47e6aa10a023c508612da7593354`](https://github.com/worktile/plait/commit/9ce99cab038f47e6aa10a023c508612da7593354) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename isDrawElementClosed to isClosedDrawElement and add isDrawElement condition
    rename isCustomGeometryClosed to isClosedCustomGeometry

## 0.74.0

### Patch Changes

-   [#997](https://github.com/worktile/plait/pull/997) [`58d14d6eb`](https://github.com/worktile/plait/commit/58d14d6eb8576f9ce2ca676622c6db5a98d340f1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - apply default fill just element is flowchart element

## 0.73.0

### Minor Changes

-   [#993](https://github.com/worktile/plait/pull/993) [`60a7c164c`](https://github.com/worktile/plait/commit/60a7c164ccc2119624be4d891fea3bdb4b95fba7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - disable arrowLine rotation

### Patch Changes

-   [#995](https://github.com/worktile/plait/pull/995) [`20b7b661a`](https://github.com/worktile/plait/commit/20b7b661a319210d1e2fbc5db1f858c0528081e7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix resize single image issue

*   [#994](https://github.com/worktile/plait/pull/994) [`4792c7067`](https://github.com/worktile/plait/commit/4792c706710cd907df88c60d673373b99b413cf8) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix swimlane text position issue and add strict type for engine options

## 0.72.0

### Minor Changes

-   [#991](https://github.com/worktile/plait/pull/991) [`343686bc2`](https://github.com/worktile/plait/commit/343686bc211d33bce89ff2a93855b8716ed3e653) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove withGeometryResize plugin and withDrawResize support single element resize

    all draw elements and custom geometry elements support rotation

*   [#979](https://github.com/worktile/plait/pull/979) [`9933b62e9`](https://github.com/worktile/plait/commit/9933b62e97c59be59ba06ed5dcb204deda2474f4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract buildClipboardData and insertClipboardData to common and support scalable fun

    rewrite buildClipboardData and insertClipboardData by basic method

    fix copy arrow-line error

-   [#981](https://github.com/worktile/plait/pull/981) [`8d343b564`](https://github.com/worktile/plait/commit/8d343b5644d2be3e772470721c450f50f64d0277) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support custom geometry

*   [#986](https://github.com/worktile/plait/pull/986) [`398dc4451`](https://github.com/worktile/plait/commit/398dc44513468ea33c60d0884dad238db0ce9706) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract isRectangleHitRotatedPoints to calculate rectangle hit rotate points

-   [#978](https://github.com/worktile/plait/pull/978) [`3409c8bf9`](https://github.com/worktile/plait/commit/3409c8bf92c17091e85e09bc7d1df3d122a6996b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename line -> vector-line

### Patch Changes

-   [#987](https://github.com/worktile/plait/pull/987) [`c759b8c0b`](https://github.com/worktile/plait/commit/c759b8c0bc95023cc45624814e1cad96e7b6fb6f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - should rewrite clipboardContext after invoking addOrCreateClipboardContext

## 0.71.0

## 0.70.0

## 0.69.2

## 0.69.1

## 0.69.0

### Minor Changes

-   [`0f8bb0f51`](https://github.com/worktile/plait/commit/0f8bb0f51a0cd95b322712d9812a3ccd35cd47a6) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove touch handle and use touchstart event to prevent container scrolling on mobile device

## 0.68.0

### Minor Changes

-   [`c743b0245`](https://github.com/worktile/plait/commit/c743b0245cec060c344b8101afb8f0e1c4e22e06) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support set null to remove color property

## 0.67.2

### Patch Changes

-   [`e0674af84`](https://github.com/worktile/plait/commit/ca05380e50dc90decad34ce63996266e0674af84) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix rotate error #WIK-16663

## 0.67.1

## 0.67.0

### Minor Changes

-   [`4bd3e8316`](https://github.com/worktile/plait/commit/4bd3e83162527e8bc460b58db20ef85614c30cc5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use global selection class (`selection-rectangle`), and use global dragging state for mind node dnd

## 0.66.1

## 0.66.0

### Patch Changes

-   [`c118c6d67`](https://github.com/worktile/plait/commit/c118c6d6702c4de7b6d527e48e7cf77d5ee39e7c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - resolve batch resize geometry issue

*   [#966](https://github.com/worktile/plait/pull/966) [`f284daabf`](https://github.com/worktile/plait/commit/f284daabfe830dc5407a9fa47118ca9ebac5b282) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add clipboard test

## 0.65.2

### Patch Changes

-   [#964](https://github.com/worktile/plait/pull/964) [`99ec49df0`](https://github.com/worktile/plait/commit/99ec49df010875f4b4fb61705f82a864df84ccee) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix insertClipboardData order error

## 0.65.1

## 0.65.0

## 0.65.0-next.0

## 0.64.9

### Patch Changes

-   [#960](https://github.com/worktile/plait/pull/960) [`56c04df75`](https://github.com/worktile/plait/commit/56c04df75aa8b9d8140edd274fafa5b1dd99d32f) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - set textManage key to board

## 0.64.8

## 0.64.7

## 0.64.6

## 0.64.5

### Patch Changes

-   [`fe711d3e0`](https://github.com/worktile/plait/commit/fe711d3e037dd72fb5d23ad02fb4c809cc8a1de1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct height, textHeight, width when zoom is not 100% for operations: resize, remove image, add image and so on

## 0.64.4

## 0.64.3

## 0.64.2

### Patch Changes

-   [#959](https://github.com/worktile/plait/pull/959) [`a47f09a6f`](https://github.com/worktile/plait/commit/a47f09a6f8fdef405d8cdd8de36470c04c5d2f2d) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix defects in dblclick and moving

## 0.64.1

### Patch Changes

-   [#956](https://github.com/worktile/plait/pull/956) [`507762a38`](https://github.com/worktile/plait/commit/507762a3815fe4a561e1a09b905ffe9b9fbc6bf6) Thanks [@MissLixf](https://github.com/MissLixf)! - fix vector line hit and rectangle hit

## 0.64.0

### Minor Changes

-   [#943](https://github.com/worktile/plait/pull/943) [`d66c77e70`](https://github.com/worktile/plait/commit/d66c77e70ffd90f51798227b3bc341112e005a88) Thanks [@MissLixf](https://github.com/MissLixf)! - support vector pen

## 0.63.0

## 0.62.0

### Minor Changes

-   [#914](https://github.com/worktile/plait/pull/914) [`92436588f`](https://github.com/worktile/plait/commit/92436588fa95557474c8ebc0c282330376622fb4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Framework agnostic refactoring:

    1. Use `measureElement` to measure text width and height

    2. Use `text-manage` in `@plait/common` to render text

    3. Provide an overridable method `renderEmoji` in `@plait/mind` to remove the dependency on Angular and transform the response generator

    4. Provide an overridable method `renderLabelIcon` in `@plait/flow` to remove the dependency on Angular and transform the response generator

    ***

    Framework agnostic 改造:

    1. 改用 `measureElement` 测量文本宽高

    2. 改用 `@plait/common` 中的 `text-manage` 实现文本的渲染

    3. `@plait/mind` 中提供可重写方法 `renderEmoji` 解除对 Angular 的依赖，并且改造响应 generator

    4. `@plait/flow` 中提供可重写方法 `renderLabelIcon` 解除对 Angular 的依赖，并且改造响应 generator

*   [#922](https://github.com/worktile/plait/pull/922) [`0e1ddecc4`](https://github.com/worktile/plait/commit/0e1ddecc45b76f4093944d340bfe5670a80e2b1b) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - refactor getHitElementByPoint return value

    add getHitElement to board, the hit element is determined by the plugin

-   [#923](https://github.com/worktile/plait/pull/923) [`e3247409b`](https://github.com/worktile/plait/commit/e3247409b6edd8b5001d3bfb892afe65d8e291d2) Thanks [@MissLixf](https://github.com/MissLixf)! - change PlaitLine to PlaitArrowLine; and change bound function with arrowLine

*   [#918](https://github.com/worktile/plait/pull/918) [`6fff37862`](https://github.com/worktile/plait/commit/6fff37862833aa0ee43adec1c3b266ea9fb2d602) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set border style for table border

### Patch Changes

-   [#921](https://github.com/worktile/plait/pull/921) [`2d8b964d0`](https://github.com/worktile/plait/commit/2d8b964d06443c1643d4c26abe6a2899f4e29e7b) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix set text property error when select table

*   [#939](https://github.com/worktile/plait/pull/939) [`1c58e3448`](https://github.com/worktile/plait/commit/1c58e34484c99afdb36ff9a1ae75664949b1797d) Thanks [@MissLixf](https://github.com/MissLixf)! - add isDrawElementClosed function

-   [`ec00cb4f4`](https://github.com/worktile/plait/commit/ec00cb4f4c3cff6fbab7ed7ab67ef48e3efb47ee) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support `isPreventClearSelection` in WithSelectionPluginOptions(with-selection)

    extract `getSelectionOptions` and `setSelectionOptions` to set/get options of selection

    rename `isMultipleSelection` to `isMultiple` in WithSelectionPluginOptions(with-selection)

    rename `WithPluginOptions` to `WithSelectionPluginOptions` and rename `PlaitPluginOptions` to `WithPluginOptions`

*   [#920](https://github.com/worktile/plait/pull/920) [`4bd014d33`](https://github.com/worktile/plait/commit/4bd014d33aa84b34d96344bbf7bda5b6c23c2011) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - memorize line text property

-   [#935](https://github.com/worktile/plait/pull/935) [`716e8f23f`](https://github.com/worktile/plait/commit/716e8f23fbfd6394b917b1e35ff3cb34d4d848dc) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - handle enter event when editing text

*   [#924](https://github.com/worktile/plait/pull/924) [`9c1e653e9`](https://github.com/worktile/plait/commit/9c1e653e9767c07677af40017eaa0fa4637123c5) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix create swimlane error by drawing

-   [#942](https://github.com/worktile/plait/pull/942) [`7d1e71348`](https://github.com/worktile/plait/commit/7d1e71348f2c4da4c86df5b6402f2e8cef9a8508) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - throw new Error when get cell points

*   [#925](https://github.com/worktile/plait/pull/925) [`9acb332fc`](https://github.com/worktile/plait/commit/9acb332fc2d9dd4f87ce226a725226769508a2af) Thanks [@MissLixf](https://github.com/MissLixf)! - set the fill property of unclosed path to be transparent

-   [#930](https://github.com/worktile/plait/pull/930) [`48a780120`](https://github.com/worktile/plait/commit/48a780120c4ed9d2106dc2e153fd30840a1953f2) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set cell text property

*   [#940](https://github.com/worktile/plait/pull/940) [`ff83a2706`](https://github.com/worktile/plait/commit/ff83a27067e09169eb9caa818e5d419a8a47b5b1) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix link swimlane error by autocomplete

-   [#926](https://github.com/worktile/plait/pull/926) [`42b285ce7`](https://github.com/worktile/plait/commit/42b285ce718f04f4ef67b16d1be2d9a178e15dc3) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set table fill

*   [`7625c6cb2`](https://github.com/worktile/plait/commit/7625c6cb228fa66a408b00997a7b81d5fd9d8d6d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update peerDependencies

-   [#934](https://github.com/worktile/plait/pull/934) [`1af156157`](https://github.com/worktile/plait/commit/1af156157cb606c043084e6fae339be5987f14d5) Thanks [@MissLixf](https://github.com/MissLixf)! - fix resize geometry without text error

*   [#941](https://github.com/worktile/plait/pull/941) [`b6aad2054`](https://github.com/worktile/plait/commit/b6aad2054861240ebab57e165c675594c8826a2d) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - adjust line dash value for dotted

## 0.62.0-next.10

### Patch Changes

-   [`ec00cb4f4`](https://github.com/worktile/plait/commit/ec00cb4f4c3cff6fbab7ed7ab67ef48e3efb47ee) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support `isPreventClearSelection` in WithSelectionPluginOptions(with-selection)

    extract `getSelectionOptions` and `setSelectionOptions` to set/get options of selection

    rename `isMultipleSelection` to `isMultiple` in WithSelectionPluginOptions(with-selection)

    rename `WithPluginOptions` to `WithSelectionPluginOptions` and rename `PlaitPluginOptions` to `WithPluginOptions`

## 0.62.0-next.9

### Patch Changes

-   [`7625c6cb2`](https://github.com/worktile/plait/commit/7625c6cb228fa66a408b00997a7b81d5fd9d8d6d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update peerDependencies

## 0.62.0-next.8

### Patch Changes

-   [#939](https://github.com/worktile/plait/pull/939) [`1c58e3448`](https://github.com/worktile/plait/commit/1c58e34484c99afdb36ff9a1ae75664949b1797d) Thanks [@MissLixf](https://github.com/MissLixf)! - add isDrawElementClosed function

*   [#935](https://github.com/worktile/plait/pull/935) [`716e8f23f`](https://github.com/worktile/plait/commit/716e8f23fbfd6394b917b1e35ff3cb34d4d848dc) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - handle enter event when editing text

-   [#942](https://github.com/worktile/plait/pull/942) [`7d1e71348`](https://github.com/worktile/plait/commit/7d1e71348f2c4da4c86df5b6402f2e8cef9a8508) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - throw new Error when get cell points

*   [#940](https://github.com/worktile/plait/pull/940) [`ff83a2706`](https://github.com/worktile/plait/commit/ff83a27067e09169eb9caa818e5d419a8a47b5b1) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix link swimlane error by autocomplete

-   [#941](https://github.com/worktile/plait/pull/941) [`b6aad2054`](https://github.com/worktile/plait/commit/b6aad2054861240ebab57e165c675594c8826a2d) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - adjust line dash value for dotted

## 0.62.0-next.7

### Minor Changes

-   [#922](https://github.com/worktile/plait/pull/922) [`0e1ddecc4`](https://github.com/worktile/plait/commit/0e1ddecc45b76f4093944d340bfe5670a80e2b1b) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - refactor getHitElementByPoint return value

    add getHitElement to board, the hit element is determined by the plugin

*   [#923](https://github.com/worktile/plait/pull/923) [`e3247409b`](https://github.com/worktile/plait/commit/e3247409b6edd8b5001d3bfb892afe65d8e291d2) Thanks [@MissLixf](https://github.com/MissLixf)! - change PlaitLine to PlaitArrowLine; and change bound function with arrowLine

### Patch Changes

-   [#921](https://github.com/worktile/plait/pull/921) [`2d8b964d0`](https://github.com/worktile/plait/commit/2d8b964d06443c1643d4c26abe6a2899f4e29e7b) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix set text property error when select table

*   [#920](https://github.com/worktile/plait/pull/920) [`4bd014d33`](https://github.com/worktile/plait/commit/4bd014d33aa84b34d96344bbf7bda5b6c23c2011) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - memorize line text property

-   [#924](https://github.com/worktile/plait/pull/924) [`9c1e653e9`](https://github.com/worktile/plait/commit/9c1e653e9767c07677af40017eaa0fa4637123c5) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix create swimlane error by drawing

*   [#925](https://github.com/worktile/plait/pull/925) [`9acb332fc`](https://github.com/worktile/plait/commit/9acb332fc2d9dd4f87ce226a725226769508a2af) Thanks [@MissLixf](https://github.com/MissLixf)! - set the fill property of unclosed path to be transparent

-   [#930](https://github.com/worktile/plait/pull/930) [`48a780120`](https://github.com/worktile/plait/commit/48a780120c4ed9d2106dc2e153fd30840a1953f2) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set cell text property

*   [#926](https://github.com/worktile/plait/pull/926) [`42b285ce7`](https://github.com/worktile/plait/commit/42b285ce718f04f4ef67b16d1be2d9a178e15dc3) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set table fill

-   [#934](https://github.com/worktile/plait/pull/934) [`1af156157`](https://github.com/worktile/plait/commit/1af156157cb606c043084e6fae339be5987f14d5) Thanks [@MissLixf](https://github.com/MissLixf)! - fix resize geometry without text error

## 0.62.0-next.6

## 0.62.0-next.5

## 0.62.0-next.4

## 0.62.0-next.3

## 0.62.0-next.2

## 0.62.0-next.1

### Minor Changes

-   [#918](https://github.com/worktile/plait/pull/918) [`6fff37862`](https://github.com/worktile/plait/commit/6fff37862833aa0ee43adec1c3b266ea9fb2d602) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set border style for table border

## 0.62.0-next.0

### Minor Changes

-   [#914](https://github.com/worktile/plait/pull/914) [`92436588`](https://github.com/worktile/plait/commit/92436588fa95557474c8ebc0c282330376622fb4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Framework agnostic refactoring:

    1. Use `measureElement` to measure text width and height

    2. Use `text-manage` in `@plait/common` to render text

    3. Provide an overridable method `renderEmoji` in `@plait/mind` to remove the dependency on Angular and transform the response generator

    4. Provide an overridable method `renderLabelIcon` in `@plait/flow` to remove the dependency on Angular and transform the response generator

    ***

    Framework agnostic 改造:

    1. 改用 `measureElement` 测量文本宽高

    2. 改用 `@plait/common` 中的 `text-manage` 实现文本的渲染

    3. `@plait/mind` 中提供可重写方法 `renderEmoji` 解除对 Angular 的依赖，并且改造响应 generator

    4. `@plait/flow` 中提供可重写方法 `renderLabelIcon` 解除对 Angular 的依赖，并且改造响应 generator

## 0.61.0

### Minor Changes

-   [#903](https://github.com/worktile/plait/pull/903) [`f569d88bd`](https://github.com/worktile/plait/commit/f569d88bd48580aec9b250cfd5c5d8941ae2bebf) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set cell fill

    extend getRectangleByPoints to support multi-points

*   [#900](https://github.com/worktile/plait/pull/900) [`fa637e94f`](https://github.com/worktile/plait/commit/fa637e94f1d350a603189ab5f37f87a69a075562) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - adjust swimlane and uml interface、class type

-   [#908](https://github.com/worktile/plait/pull/908) [`1ee86dc75`](https://github.com/worktile/plait/commit/1ee86dc75597b44025ab38b529d9b9b2331f557a) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support swimlane without header

*   [#910](https://github.com/worktile/plait/pull/910) [`be8a3d28c`](https://github.com/worktile/plait/commit/be8a3d28cef186151cc7630f15ff10d102922f18) Thanks [@MissLixf](https://github.com/MissLixf)! - add component componentBox and template shape for uml

-   [#906](https://github.com/worktile/plait/pull/906) [`70b15547c`](https://github.com/worktile/plait/commit/70b15547c9abd0905329142666ebd81e25a4cf35) Thanks [@MissLixf](https://github.com/MissLixf)! - add assembly requiredInterface and providedInterface shape for uml

### Patch Changes

-   [#911](https://github.com/worktile/plait/pull/911) [`88ed28e9b`](https://github.com/worktile/plait/commit/88ed28e9bfff6884a44ce31dc931891b53b3cc5f) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix get options undefined error

*   [#904](https://github.com/worktile/plait/pull/904) [`ed5fac97d`](https://github.com/worktile/plait/commit/ed5fac97d048d2e4d0e09fc761d8ab9ed42f0765) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - clear previous selected cells

-   [#901](https://github.com/worktile/plait/pull/901) [`c5f5cc6ca`](https://github.com/worktile/plait/commit/c5f5cc6ca7742cb03e04afc9699f04b12599ed9a) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add updateSwimlaneCount function

*   [#907](https://github.com/worktile/plait/pull/907) [`bc57da65b`](https://github.com/worktile/plait/commit/bc57da65beff31c3d145c572d0dc0802f508e3a7) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support table theme

-   [#909](https://github.com/worktile/plait/pull/909) [`ba2c21b83`](https://github.com/worktile/plait/commit/ba2c21b837c13a5c5ed9e541cf9f9c535faf0ea4) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fixed the problem of table-bound lines paste failure

## 0.60.0

### Minor Changes

-   [#895](https://github.com/worktile/plait/pull/895) [`c6e292d37`](https://github.com/worktile/plait/commit/c6e292d37310b8158a9b6973dd883fe803222eaf) Thanks [@MissLixf](https://github.com/MissLixf)! - add class and interface shape for uml

*   [#896](https://github.com/worktile/plait/pull/896) [`3a1f880c6`](https://github.com/worktile/plait/commit/3a1f880c6d5d51e9018179d11adfe9172bac2776) Thanks [@MissLixf](https://github.com/MissLixf)! - add activation,object and deletion shape for uml

-   [#898](https://github.com/worktile/plait/pull/898) [`ba6a379f7`](https://github.com/worktile/plait/commit/ba6a379f726105fbf151f95a825f5da8a59b4992) Thanks [@MissLixf](https://github.com/MissLixf)! - add note,activityClass,simpleClass,port and branchMerge shape for uml

### Patch Changes

-   [#899](https://github.com/worktile/plait/pull/899) [`72f63865b`](https://github.com/worktile/plait/commit/72f63865b2c4a7d1ede3a8ae0f327f6c77bf4af2) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix remove column and row error

## 0.59.0

### Minor Changes

-   [#891](https://github.com/worktile/plait/pull/891) [`e9a7f04c8`](https://github.com/worktile/plait/commit/e9a7f04c8538f32a70dd3743406fff1edf02b4c4) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set partial text property for multiple text nodes

    support get text property from multiple text nodes

## 0.58.0

### Minor Changes

-   [#869](https://github.com/worktile/plait/pull/869) [`9087be60`](https://github.com/worktile/plait/commit/9087be60a1c9b0533098ef937c20dc11000667b2) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add generics params to draw and getTextRectangle

*   [#873](https://github.com/worktile/plait/pull/873) [`fd2c0b90`](https://github.com/worktile/plait/commit/fd2c0b906d596dc01d187e3569eb111edf3adc39) Thanks [@MissLixf](https://github.com/MissLixf)! - add UML actor 、useCase and container shape

-   [#871](https://github.com/worktile/plait/pull/871) [`c45abb66`](https://github.com/worktile/plait/commit/c45abb662a8adb546f0bda549b39b66dfaa85824) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support render vertical text

*   [`fd1213cd`](https://github.com/worktile/plait/commit/fd1213cd69cf8da40bacb35d41e1452fc3cd91a9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract PlaitCommonImage type which include universal properties of image element

-   [#876](https://github.com/worktile/plait/pull/876) [`83d4d725`](https://github.com/worktile/plait/commit/83d4d7258a5c4058d4f3d423a39caddd2ba23f64) Thanks [@MissLixf](https://github.com/MissLixf)! - support multiple text geometry

    add package and combinedFragment shape for UML

*   [#870](https://github.com/worktile/plait/pull/870) [`866ca871`](https://github.com/worktile/plait/commit/866ca871b06a13e8e64bbb32aca3e2cad285cef7) Thanks [@MissLixf](https://github.com/MissLixf)! - GeometryComponent support multi text

-   [#889](https://github.com/worktile/plait/pull/889) [`fff28ee2`](https://github.com/worktile/plait/commit/fff28ee23e1e3c539756a0a3d4d5467991105071) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support create default swimlane

*   [#888](https://github.com/worktile/plait/pull/888) [`f6cb9b95`](https://github.com/worktile/plait/commit/f6cb9b95545d1399cd55de4fd7daed3d430b2a03) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add isDrawElementsIncludeText function

    support table linking

-   [#884](https://github.com/worktile/plait/pull/884) [`c91c72c5`](https://github.com/worktile/plait/commit/c91c72c55b4ded23dd4406d6129cffb59c3f984f) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support table copy and paste

*   [#879](https://github.com/worktile/plait/pull/879) [`d4941d04`](https://github.com/worktile/plait/commit/d4941d044b1312d0b3dfa4c7cf74d34efb6591a6) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - init swimlane

    support add/remove swimlane row/column

-   [#885](https://github.com/worktile/plait/pull/885) [`f0c9db08`](https://github.com/worktile/plait/commit/f0c9db08c5da256ee9dc4610c0432f23b62d7be5) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add angle to PlaitElement

*   [#864](https://github.com/worktile/plait/pull/864) [`ea97097b`](https://github.com/worktile/plait/commit/ea97097b2c09e3fd89753437d4c7c95702ac2c7d) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add table plugin

-   [#886](https://github.com/worktile/plait/pull/886) [`ce5ee718`](https://github.com/worktile/plait/commit/ce5ee7185132c4e90d237756902b88f4198eb370) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support table and cell resize

### Patch Changes

-   [#878](https://github.com/worktile/plait/pull/878) [`66869fa7`](https://github.com/worktile/plait/commit/66869fa79eaf9b88ed4dd334f04af87848af2467) Thanks [@MissLixf](https://github.com/MissLixf)! - reset points when entering text into element with autoSize and angle

*   [#872](https://github.com/worktile/plait/pull/872) [`081171a0`](https://github.com/worktile/plait/commit/081171a0c42c528dd2c6f5fc056d003c882c1eef) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support text edit in cell

    add KEY_TO_TEXT_MANAGE Map

-   [#874](https://github.com/worktile/plait/pull/874) [`fb952110`](https://github.com/worktile/plait/commit/fb9521108840a533d5701ca1b46e28d62958dcf2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - clear temporaryElement in plugin withGeometryCreateByDrag

*   [#890](https://github.com/worktile/plait/pull/890) [`2070382b`](https://github.com/worktile/plait/commit/2070382b979c57d368808ee4c2e8f966e7f2d784) Thanks [@cmm-va](https://github.com/cmm-va)! - add export

-   [#881](https://github.com/worktile/plait/pull/881) [`90c6cf9f`](https://github.com/worktile/plait/commit/90c6cf9f495340105a1d7f213078d551da45b6ee) Thanks [@MissLixf](https://github.com/MissLixf)! - fix hit logic and memorize for multiple text geometry

*   [#877](https://github.com/worktile/plait/pull/877) [`5f77bc8d`](https://github.com/worktile/plait/commit/5f77bc8de145450d00b86d963133f5ff4e217d60) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix text edit error

-   [#887](https://github.com/worktile/plait/pull/887) [`4192c487`](https://github.com/worktile/plait/commit/4192c487c02bbf682b55a4f8d5434073585e2983) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add isHitElement and isHitSelectedRectangle function

    fix rotate error

## 0.57.0

### Minor Changes

-   [#865](https://github.com/worktile/plait/pull/865) [`dcb5263a9`](https://github.com/worktile/plait/commit/dcb5263a9110085a5b2e8db69be3f103937b6bce) Thanks [@MissLixf](https://github.com/MissLixf)! - add display shape for flowchart

*   [#858](https://github.com/worktile/plait/pull/858) [`35418e50e`](https://github.com/worktile/plait/commit/35418e50e0d873515c7e21f1edbb02b7ca702691) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - init swimlane

## 0.56.2

### Patch Changes

-   [#868](https://github.com/worktile/plait/pull/868) [`fcd154300`](https://github.com/worktile/plait/commit/fcd154300695773f21123fab718b839267815658) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - adjusting the execution order of plugins.

*   [#868](https://github.com/worktile/plait/pull/868) [`6f6345b2e`](https://github.com/worktile/plait/commit/6f6345b2e67fe95e0028574f60d98b6722789037) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rerender geometry active state when start to edit text and exit to edit text

    clear clearHoverHitTestRef state when canResize is false

-   [#868](https://github.com/worktile/plait/pull/868) [`a28925a24`](https://github.com/worktile/plait/commit/a28925a249e015d4079cac272af15fce32e5777d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - adjust start text position

## 0.56.1

### Patch Changes

-   [`c659c36f2`](https://github.com/worktile/plait/commit/c659c36f2498a90c2145e96fc0c910d267fadb01) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - delete text memory property when remove this property

*   [`857b32b57`](https://github.com/worktile/plait/commit/857b32b57bf52001957518dffdd93b781f1f4688) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - set property for some basic shapes

-   [`d67c34517`](https://github.com/worktile/plait/commit/d67c345172391eaf477928950e423a363045641d) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add operation type for setFragment

## 0.56.0

### Minor Changes

-   [#851](https://github.com/worktile/plait/pull/851) [`f854a648`](https://github.com/worktile/plait/commit/f854a648867742a1e6dab7d6387e96601e8baa11) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support alt key duplicate

*   [#848](https://github.com/worktile/plait/pull/848) [`123d4880`](https://github.com/worktile/plait/commit/123d4880e1a121f481e0499f29da8e78f93c99fa) Thanks [@MissLixf](https://github.com/MissLixf)! - add noteSquare, noteCurlyLeft and noteCurlyRight shape for flowchart

-   [#850](https://github.com/worktile/plait/pull/850) [`fd05792e`](https://github.com/worktile/plait/commit/fd05792e54c1ee63b81b5d22f831f46eb986f80a) Thanks [@MissLixf](https://github.com/MissLixf)! - add database,hardDisk and internalStorage shape for flowchart

*   [#846](https://github.com/worktile/plait/pull/846) [`ac660c60`](https://github.com/worktile/plait/commit/ac660c6066499beb861076533749dbbf92ab437e) Thanks [@MissLixf](https://github.com/MissLixf)! - add document and multiDocument shape for flowchart

-   [#845](https://github.com/worktile/plait/pull/845) [`d873bc39`](https://github.com/worktile/plait/commit/d873bc391dbfc9cc56a912a986f81399a7182b9b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - try to remove ELEMENT_TO_COMPONENT and getComponent

    add NODE_TO_CONTAINER_G、NODE_TO_G to store element and g's connection

    add ELEMENT_TO_REF to store element and other element-instance's connection

    remove the code that invoke getComponent in core、common、mind、draw

*   [`8f2083f9`](https://github.com/worktile/plait/commit/8f2083f93acbe897154bae72c6f6b4ab66cceb57) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - should update target line element ref when add text

### Patch Changes

-   [`1c56b92d`](https://github.com/worktile/plait/commit/1c56b92d1232fe69cb6d3678925efe5436005ddb) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix element can not be selected after creating

    [mind]: fix console error after creating

*   [#844](https://github.com/worktile/plait/pull/844) [`ce31af08`](https://github.com/worktile/plait/commit/ce31af089a6dd145f470bfb58aad6ebad4c55401) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - prevent draw group rectangleG when pointer type is not selection or resizing

-   [#852](https://github.com/worktile/plait/pull/852) [`94cc6da4`](https://github.com/worktile/plait/commit/94cc6da46779b3f5eed3da9a87e6a8bd8003fa99) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - hide middlePoints on line when edit text

    fix the issue where the line cannot be resized when the text and drag point overlap

*   [#843](https://github.com/worktile/plait/pull/843) [`b1f8557e`](https://github.com/worktile/plait/commit/b1f8557e2a0477fcb2025ef2fe13064c6a26a230) Thanks [@MissLixf](https://github.com/MissLixf)! - fix angle snap error when rotate

-   [#847](https://github.com/worktile/plait/pull/847) [`99097c54`](https://github.com/worktile/plait/commit/99097c545284f1d5e0509455c70d31020c0f76ad) Thanks [@MissLixf](https://github.com/MissLixf)! - remove circle engine

    move function getNearestPointBetweenPointAndEllipse into math file

## 0.55.1

## 0.55.0

### Minor Changes

-   [#833](https://github.com/worktile/plait/pull/833) [`28a239cc`](https://github.com/worktile/plait/commit/28a239ccd8afd1835a6afc47208c6cd5f4d87c2c) Thanks [@MissLixf](https://github.com/MissLixf)! - support snap angle when rotate with hotkey

*   [#828](https://github.com/worktile/plait/pull/828) [`2b083781`](https://github.com/worktile/plait/commit/2b083781c5264c0d30f81f43346ce73de77d06d5) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - rename setFragment to buildFragment

    remove DataTransfer param of setFragment and insertFragment

    support duplicate elements

### Patch Changes

-   [#808](https://github.com/worktile/plait/pull/808) [`f813d61c`](https://github.com/worktile/plait/commit/f813d61c142a712bec5458df3fadcfa1506700be) Thanks [@MissLixf](https://github.com/MissLixf)! - add predefinedProcess shape

*   [#802](https://github.com/worktile/plait/pull/802) [`a028814d`](https://github.com/worktile/plait/commit/a028814d5dfda0f04d8c3b37b56448e60820b1c0) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add cloud shape

-   [#812](https://github.com/worktile/plait/pull/812) [`8d68ce81`](https://github.com/worktile/plait/commit/8d68ce81d1c82a1ff08ea3ce28ea063eca4c97aa) Thanks [@MissLixf](https://github.com/MissLixf)! - add or and summingJunction shape for flow and add createCircleEngine function

*   [#809](https://github.com/worktile/plait/pull/809) [`86e5b856`](https://github.com/worktile/plait/commit/86e5b856858aa0f681e8ffc4d1f82ab30280449b) Thanks [@MissLixf](https://github.com/MissLixf)! - add offPage shape

-   [#811](https://github.com/worktile/plait/pull/811) [`e8c80010`](https://github.com/worktile/plait/commit/e8c800106ccb7f04ee86dbeabd1572c734d32355) Thanks [@MissLixf](https://github.com/MissLixf)! - fix(draw): fix manualInput shape line error

*   [#835](https://github.com/worktile/plait/pull/835) [`1406d03c`](https://github.com/worktile/plait/commit/1406d03cfbbb714825771d464deab21151aeb9dd) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support dotted line

-   [#810](https://github.com/worktile/plait/pull/810) [`d3be4a3d`](https://github.com/worktile/plait/commit/d3be4a3d6faf7b959ad931e6e04eb3da26a90ceb) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support render snap line when create
    refactor snap handle

*   [#820](https://github.com/worktile/plait/pull/820) [`cea92cad`](https://github.com/worktile/plait/commit/cea92cad6224f9209989e56d0153b47a419bb1cf) Thanks [@MissLixf](https://github.com/MissLixf)! - feat(draw): support rotate interaction

## 0.54.0

### Minor Changes

-   [`c16b08ab`](https://github.com/worktile/plait/commit/c16b08ab502fb1b7d2f4b52b24f6b463766c3147) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update line snapping logic:

    1. snapping when the point is close to edge or connector

    2. no snapping when the end point is at inside element

*   [`2cd8d926`](https://github.com/worktile/plait/commit/2cd8d926092a88b3a117e32f1170053e6546fd73) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename align to snap

-   [#801](https://github.com/worktile/plait/pull/801) [`a301c889`](https://github.com/worktile/plait/commit/a301c8899b9f84d97f0f94bbb9a09f5c9ac9221d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - When batching `Resize`, if the element has a rotation angle, the axis of `Resize` will be re-determined based on the rotation angle.

    `plait/core`: Extract the `isAxisChangedByAngle` method to determine whether the rotation angle will cause the `Resize` axis of the element to change.

    批量`Resize`时，如果元素有旋转角度则根据旋转角度重新确定`Resize`的轴

    `plait/core`: 提取`isAxisChangedByAngle`方法用于判断旋转角度是会造成元素的`Resize`轴线是否发生变化

*   [`9b25c6d6`](https://github.com/worktile/plait/commit/9b25c6d6cbebbb172540df5f1faeb7f499963557) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support assign the origin data when invoke getRelatedFragment

-   [`0f4fe824`](https://github.com/worktile/plait/commit/0f4fe8243bc5e3b7154244131dd762dab4ee9584) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - handle self-loop line route

### Patch Changes

-   [#799](https://github.com/worktile/plait/pull/799) [`52b78c14`](https://github.com/worktile/plait/commit/52b78c1465510909f003d2b4d4cdce23e32a0770) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - align elbow line points without custom points

*   [#798](https://github.com/worktile/plait/pull/798) [`1af71bf8`](https://github.com/worktile/plait/commit/1af71bf8f0166a733a43e6839e2d426493502ef7) Thanks [@MissLixf](https://github.com/MissLixf)! - fix(draw): check element angle when rotate

-   [#803](https://github.com/worktile/plait/pull/803) [`fa314cf4`](https://github.com/worktile/plait/commit/fa314cf4a9f6c04200bc80c616f533ed3f4ea1a8) Thanks [@MissLixf](https://github.com/MissLixf)! - fix(draw): align for rotate element

*   [#805](https://github.com/worktile/plait/pull/805) [`a5139e8a`](https://github.com/worktile/plait/commit/a5139e8a65636068d203027193dbcf3efdf4c104) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add overridable method drawActiveRectangle to implement custom drawing active rectangle

## 0.53.0

### Minor Changes

-   [#781](https://github.com/worktile/plait/pull/781) [`88140782`](https://github.com/worktile/plait/commit/881407821ab449553b438d33e2db216121414ba7) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add canAddToGroup for board
    support mindmap group

*   [#775](https://github.com/worktile/plait/pull/775) [`63fa2b8b`](https://github.com/worktile/plait/commit/63fa2b8bf40f5ad4c9f888145d7ce9e511b76bd8) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support group copy and paste

-   [#783](https://github.com/worktile/plait/pull/783) [`09b2f382`](https://github.com/worktile/plait/commit/09b2f382723d21bcb1e1f7ea4b11833355d66716) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - export GroupTransforms and support group hotkey

*   [#773](https://github.com/worktile/plait/pull/773) [`3c273292`](https://github.com/worktile/plait/commit/3c2732924b0c090f343be64efe28c4459dd4a8d5) Thanks [@MissLixf](https://github.com/MissLixf)! - feat(draw): support rotate resize

-   [#785](https://github.com/worktile/plait/pull/785) [`69645906`](https://github.com/worktile/plait/commit/69645906a4ece02e3ad66ca2bb45eaff429428d2) Thanks [@MissLixf](https://github.com/MissLixf)! - support draw line for element with angle

### Patch Changes

-   [#789](https://github.com/worktile/plait/pull/789) [`df12d194`](https://github.com/worktile/plait/commit/df12d194c16fcfcafb9482888c73495393a66f6e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - edit hitElement text when dblClick

## 0.51.4

### Patch Changes

-   [#777](https://github.com/worktile/plait/pull/777) [`2a0af6ef`](https://github.com/worktile/plait/commit/2a0af6ef8463b9871f86e311430d6b3efa901811) Thanks [@MissLixf](https://github.com/MissLixf)! - fix(draw): select correct elements with angle

*   [#776](https://github.com/worktile/plait/pull/776) [`3b4be4f0`](https://github.com/worktile/plait/commit/3b4be4f0f4d8e983596a61edb5016bfc6e3919bd) Thanks [@MissLixf](https://github.com/MissLixf)! - fix(draw): fix can not hit image

## 0.52.0

### Minor Changes

-   [`6b6678df`](https://github.com/worktile/plait/commit/6b6678dfd65d9cfe1b80726afdd9ef4044d9202a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - bump angular into v17

### Patch Changes

-   [`c7565c08`](https://github.com/worktile/plait/commit/c7565c08e6d52a91e2df87ac5405bdcd21406cbb) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename getPointByVector to getPointByVectorComponent
    rename getPointByUnitVectorAndDirectionComponent to getPointByVectorDirectionComponent

## 0.52.0-next.0

### Minor Changes

-   [`6b6678df`](https://github.com/worktile/plait/commit/6b6678dfd65d9cfe1b80726afdd9ef4044d9202a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - bump angular into v17

### Patch Changes

-   [`c7565c08`](https://github.com/worktile/plait/commit/c7565c08e6d52a91e2df87ac5405bdcd21406cbb) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename getPointByVector to getPointByVectorComponent
    rename getPointByUnitVectorAndDirectionComponent to getPointByVectorDirectionComponent

## 0.51.3

### Patch Changes

-   [#767](https://github.com/worktile/plait/pull/767) [`524cd91e`](https://github.com/worktile/plait/commit/524cd91efc94b8523191fdad95b3579cc4defb03) Thanks [@MissLixf](https://github.com/MissLixf)! - hit select correct with angle
    rectangle hit select correct with angle

*   [#771](https://github.com/worktile/plait/pull/771) [`1a16e813`](https://github.com/worktile/plait/commit/1a16e81385577ae69f9d0a949809f84ef113e0e1) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support addGroup and removeGroup function

-   [#764](https://github.com/worktile/plait/pull/764) [`4df58289`](https://github.com/worktile/plait/commit/4df58289a7818317fe700c803f3dd4f95840e075) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support group render and select

## 0.51.2

### Patch Changes

-   [#766](https://github.com/worktile/plait/pull/766) [`d102c69d`](https://github.com/worktile/plait/commit/d102c69d353b66b015917c758750504bf3bd71be) Thanks [@MissLixf](https://github.com/MissLixf)! - judge the edge of the element use getNearestPoint
    rename the isHit in engine to isInsidePoint
    add isInsidePoint for board

## 0.51.1

## 0.51.0

### Minor Changes

-   [`72927957`](https://github.com/worktile/plait/commit/729279576c78e16d4016613dba7c58a47c93ed33) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add `getCrossingPointsBetweenPointAndSegment` method in math
    add utils for vector: `getPointByUnitVectorAndDirectionComponent`, `getUnitVectorByPointAndPoint`
    Use the `getCrossingPointsBetweenPointAndSegment` method to get the associated points (intersection points of the axis and the line segment) that can get points and line segments. It can be used differently from `getNearestPointBetweenPointAndSegment`.

*   [#730](https://github.com/worktile/plait/pull/730) [`7cdb504a`](https://github.com/worktile/plait/commit/7cdb504ad10c49041208ce5d937d6bd4d2271295) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getMirrorDataPoints method to get correctly turning point

-   [#714](https://github.com/worktile/plait/pull/714) [`541bd50d`](https://github.com/worktile/plait/commit/541bd50dc64477d526ca959635b2ff3ad7494f70) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - elbow-line supports dragging to adjust the inflection point
    extract getSourceAndTargetOuterRectangle to common
    extract isSourceAndTargetIntersect to common
    add isHorizontalSegment to core
    add isVerticalSegment to core
    add isPointsOnSameLine to core
    refactor getElbowPoints when points.length > 2

*   [#709](https://github.com/worktile/plait/pull/709) [`469acbd1`](https://github.com/worktile/plait/commit/469acbd1fc945b1b68497f85d112feecba29d743) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support resize entire draw elements

-   [`f9e2148d`](https://github.com/worktile/plait/commit/f9e2148deaccbd4476dc1ff293ba49c176b1e9e1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - simplify elbow line points which from getPoints to avoid duplicated points which case line arrow error

*   [#722](https://github.com/worktile/plait/pull/722) [`be7fa3e5`](https://github.com/worktile/plait/commit/be7fa3e5aa437088285bc51b5474da22d11da359) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - adjust elbow line data points by key points

-   [`a00de88e`](https://github.com/worktile/plait/commit/a00de88e9a93fe350b37fd19cf757ed078c2ad82) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move getEllipseTangentSlope and getVectorFromPointAndSlope of ellipse to utils/math
    resolve stored-data shape connection point and direction issue

### Patch Changes

-   [#743](https://github.com/worktile/plait/pull/743) [`c8b3e730`](https://github.com/worktile/plait/commit/c8b3e730b6002df0d4226a7901c9718f6d9780ed) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix get vector error when resize to other side

*   [#744](https://github.com/worktile/plait/pull/744) [`712ccb12`](https://github.com/worktile/plait/commit/712ccb12a6113c5b59eb48b022732824ff529044) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - optimize the code for drawing equal lines
    add getDirectionFactorByDirectionComponent

-   [#737](https://github.com/worktile/plait/pull/737) [`91d1685c`](https://github.com/worktile/plait/commit/91d1685c62c4ac4b7717da315e3a32a0838f1174) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - isHorizontalSegment renamed to isOverHorizontal
    isVerticalSegment renamed to isOverVertical
    isPointsOnSameLine renamed to isAlign
    move the three method to Point instance
    move getRectangleByPoints to RectangleClient instance

*   [#753](https://github.com/worktile/plait/pull/753) [`6ae6671c`](https://github.com/worktile/plait/commit/6ae6671c798a03119ab7bb0049b7cc54f5d93641) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - remove all midDataPoints when renderPoints is a straight line and dataPoints are not on the line

-   [#719](https://github.com/worktile/plait/pull/719) [`fb5688e9`](https://github.com/worktile/plait/commit/fb5688e927d2ed73b50aa3b5dd52a173d447b0f7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename removeIntermediatePointsInSegment to simplifyOrthogonalPoints and fix it's issue

*   [#759](https://github.com/worktile/plait/pull/759) [`ac0893bc`](https://github.com/worktile/plait/commit/ac0893bc5278cef73c2cbb0bf0ddfe1a37b7896c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - 数据点之间存在 key points 的 scene 一定是成对出现，所以基于 start 点和 end 点计算两边的 middle key points (统一为 hasMidKeyPoints)，由 hasMidKeyPoints 去判定是否需要纠正 start 点和 end 点。
    避免 start 或者 end 点单边出现 middleKeyPoints 不为空的情况。

    Scenes with key points between data points must appear in pairs, so the middle key points on both sides are calculated based on the start point and the end point (unified as hasMidKeyPoints), and hasMidKeyPoints is used to determine whether the start point and end point need to be corrected.
    Avoid the situation where middleKeyPoints is not empty on one side of the start or end point.

-   [`de835ae1`](https://github.com/worktile/plait/commit/de835ae19e9bc26fc6d53cb1ff486b0433c3f0e7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add correctly isShift state in common with resize

*   [#749](https://github.com/worktile/plait/pull/749) [`f814763b`](https://github.com/worktile/plait/commit/f814763b902d2df31e5ed8a1a866dd464c2e3827) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - adjust all custom points and prevent parallel segment adjust when come up multiple segments

-   [#720](https://github.com/worktile/plait/pull/720) [`e709924d`](https://github.com/worktile/plait/commit/e709924df57627663d5da1d0a04c71500943819d) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add line resize snapping effect

*   [#745](https://github.com/worktile/plait/pull/745) [`d891359c`](https://github.com/worktile/plait/commit/d891359c3c95fba1c0b2ac18d602fd874721435e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - refactor ResizeAlignReaction

-   [#728](https://github.com/worktile/plait/pull/728) [`9bf3cccb`](https://github.com/worktile/plait/commit/9bf3cccbe5550ab427691dcee8da9de33aeb91a8) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - adjust getIndexAndDeleteCountByKeyPoint return value

*   [#716](https://github.com/worktile/plait/pull/716) [`5f87a900`](https://github.com/worktile/plait/commit/5f87a900ad017c662b343c52a22454719c2fb0d0) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - handle data mismatch when resize line

-   [#717](https://github.com/worktile/plait/pull/717) [`4e114faf`](https://github.com/worktile/plait/commit/4e114faf5570212f077527e64c4104c1f8661a73) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - return getPoints result when source and target intersect

*   [#718](https://github.com/worktile/plait/pull/718) [`bc7791d5`](https://github.com/worktile/plait/commit/bc7791d539f28c15c4dbbd216de2d212e19602aa) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix add point index error when resize

-   [#752](https://github.com/worktile/plait/pull/752) [`b618ae00`](https://github.com/worktile/plait/commit/b618ae003aff057e8bdf84aed29f8da1a8f8e186) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - draw align line for different scenarios
    find the smallest distance as the delta
    render only the align lines for the most recent element

*   [#724](https://github.com/worktile/plait/pull/724) [`589d2033`](https://github.com/worktile/plait/commit/589d2033057922ac1f1582d080ba0d25ba0d6e3f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modify geometry-resize by draw-resize

-   [#727](https://github.com/worktile/plait/pull/727) [`bb197d93`](https://github.com/worktile/plait/commit/bb197d93f96b2e6af04bec281eae1e2210ee87ea) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - prevent render middle point when source and target intersect

*   [#736](https://github.com/worktile/plait/pull/736) [`0e27b5b9`](https://github.com/worktile/plait/commit/0e27b5b983c8502da12fcd94beb4504c55724b78) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - render middle points by render points

-   [#751](https://github.com/worktile/plait/pull/751) [`c95c28bb`](https://github.com/worktile/plait/commit/c95c28bb7c04e886268fc2dc3de11b73fbdcada4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - get correct deltaX by deltaHeight

*   [#733](https://github.com/worktile/plait/pull/733) [`34c29aba`](https://github.com/worktile/plait/commit/34c29abaf71fd6fdcbe68da673480fff3f5a3006) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - exec getIndexAndDeleteCountByKeyPoint when resizeRef.handle is not source or target

-   [#731](https://github.com/worktile/plait/pull/731) [`bb46cca2`](https://github.com/worktile/plait/commit/bb46cca2954be18dc56daac3f87324c6e05c74d2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Remove the call to getMidKeyPoints in method getMirrorDataPoints

*   [#740](https://github.com/worktile/plait/pull/740) [`632349a1`](https://github.com/worktile/plait/commit/632349a108767f0acc1c47e403f05a677258d665) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix return handleIndex error

-   [#746](https://github.com/worktile/plait/pull/746) [`e6cb6fdf`](https://github.com/worktile/plait/commit/e6cb6fdfebf6090b2a17fe512087e84dee12aa69) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename deltaWidth to deltaX, deltaHeight to deltaY

*   [#732](https://github.com/worktile/plait/pull/732) [`106dcfb8`](https://github.com/worktile/plait/commit/106dcfb87741d39e833093fd5e07f1360872e64e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - find update point index by mirrorDataPoints

-   [`07465108`](https://github.com/worktile/plait/commit/07465108b0f1e6aa1132fadf5dc5b827425e098a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getTangentVectorByConnectionPoint in terminal engine

*   [#723](https://github.com/worktile/plait/pull/723) [`e78b3bed`](https://github.com/worktile/plait/commit/e78b3bedeee8f1d33483595c2bbb3375369dba80) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - merge same points after line resize

-   [`3258ae79`](https://github.com/worktile/plait/commit/3258ae798b0d12e1b93c422a10d06e2ab566bcf5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use isAspectRatio to replace isShift to resolve image resize issue

*   [#760](https://github.com/worktile/plait/pull/760) [`030f2d62`](https://github.com/worktile/plait/commit/030f2d6233a57ecf2267aa4c9fa7b0af241f0e03) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add next point to simplifiedNextKeyPoints

-   [#741](https://github.com/worktile/plait/pull/741) [`7a107ae9`](https://github.com/worktile/plait/commit/7a107ae95f02a3d20152c4e5b9184a59132715cb) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support equal line when resize

*   [`8e4e569e`](https://github.com/worktile/plait/commit/8e4e569e78e86dc314a8b43f1e4107c2162a808f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add resize handle when selected multiple draw elements

-   [#747](https://github.com/worktile/plait/pull/747) [`c4639948`](https://github.com/worktile/plait/commit/c4639948dafe30e431970ef9e234b2f4a824e0a1) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - draw equal line when aspect ratio resize

*   [#725](https://github.com/worktile/plait/pull/725) [`9f8d4168`](https://github.com/worktile/plait/commit/9f8d4168febece0e72b865a21a997d6e223e156e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - rerender middle point style after resize line

-   [`656c1199`](https://github.com/worktile/plait/commit/656c1199e6fceca5335fbf14cb61bc449bac7727) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct auto complete line position issue

*   [#715](https://github.com/worktile/plait/pull/715) [`2e0f1690`](https://github.com/worktile/plait/commit/2e0f16901a9a07fd06c15e18f711b6f1d3ad3d2f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve getMidElbowPoints method to get a more precise key points

-   [#750](https://github.com/worktile/plait/pull/750) [`51953bc2`](https://github.com/worktile/plait/commit/51953bc2a34425d59975d98ab3483d690e940564) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - render align lines

*   [`6fc12925`](https://github.com/worktile/plait/commit/6fc129250950de940a73687d4cdeda8d2b88a940) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename isPointOnLineSegment to isPointOnSegment and move to math file
    rename xAxis/yAxis to centerX/centerY
    rename getEdgeOnPolygonByPoint to getPolygonEdgeByConnectionPoint

-   [`71b8f23f`](https://github.com/worktile/plait/commit/71b8f23f07ff9ebf3ec71e396ecbeafc87e6574f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract getBoundingRectangle in rectangle-client and refactor getRectangleByElements by getBoundingRectangle
    calculate line rectangle by texts's rectangle and line points's rectangle

*   [`5a700b54`](https://github.com/worktile/plait/commit/5a700b5499b975f16ac7d0faaefded3a04771b8a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - isPointsOnSameLine add tolerance argument

-   [#755](https://github.com/worktile/plait/pull/755) [`04d847a6`](https://github.com/worktile/plait/commit/04d847a6bbd1fbf6b8cf0fb713fe5b1b17f51daf) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - preserve custom points when switching line shapes

## 0.50.1

### Patch Changes

-   [#702](https://github.com/worktile/plait/pull/702) [`aff5f597`](https://github.com/worktile/plait/commit/aff5f597156f562962bf42557256ef295d2328e3) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - compat firefox contextmenu copy and fix mind image copy

## 0.50.0

### Minor Changes

-   [#699](https://github.com/worktile/plait/pull/699) [`5c2f3d28`](https://github.com/worktile/plait/commit/5c2f3d28fc7a147606d101a6a2e9c44df55a7780) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove x-plait-fragment key and use text/html as standard key

### Patch Changes

-   [#701](https://github.com/worktile/plait/pull/701) [`18790e12`](https://github.com/worktile/plait/commit/18790e1272dffe80366927c19d334837ebc34b51) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add getElementsText

*   [#701](https://github.com/worktile/plait/pull/701) [`18790e12`](https://github.com/worktile/plait/commit/18790e1272dffe80366927c19d334837ebc34b51) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - refactor: uniformly handle clipboard data and add parameter for setFragment and insertFragment

## 0.49.0

### Minor Changes

-   [`8250c28a`](https://github.com/worktile/plait/commit/8250c28a0580eb06a7a1a297871df263869167fa) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract to-point to handle coordinate transform

*   [`bfacadde`](https://github.com/worktile/plait/commit/bfacaddefa2b8602741989bd8022538ded67890c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add setLineShape, modify setLineMark to support set multiple line marks

## 0.48.0

## 0.47.0

### Minor Changes

-   [`85562abc`](https://github.com/worktile/plait/commit/85562abc2af58991c1ce50a2e140a4f72ef02942) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - skip 0.46.0

## 0.46.0

### Minor Changes

-   [#693](https://github.com/worktile/plait/pull/693) [`43aca57a`](https://github.com/worktile/plait/commit/43aca57aad7863102d38440afa7e585561c080eb) Thanks [@WBbug](https://github.com/WBbug)! - correct line drag condition

## 0.45.0

### Minor Changes

-   [`1f7f90a5`](https://github.com/worktile/plait/commit/1f7f90a52eb5f9a2bf550b10f1af3a2efee2ec76) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getFirstTextManage and getFirstTextEditor, remove get textManage and getEditor in mind element and geometry element

*   [#691](https://github.com/worktile/plait/pull/691) [`6f7d869c`](https://github.com/worktile/plait/commit/6f7d869c8e5343825c20547a0f90f2bfa6b1e236) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move set_selection to pointerUp

### Patch Changes

-   [#690](https://github.com/worktile/plait/pull/690) [`c311a8ba`](https://github.com/worktile/plait/commit/c311a8bad44cda7423d728b59628ab9cbcc2370b) Thanks [@WBbug](https://github.com/WBbug)! - add getRelatedFragment

## 0.44.0

### Patch Changes

-   [#689](https://github.com/worktile/plait/pull/689) [`931566dd`](https://github.com/worktile/plait/commit/931566dddf5b164005f630f63d8bfd3c9850e377) Thanks [@WBbug](https://github.com/WBbug)! - adjust points when has boundId

*   [#688](https://github.com/worktile/plait/pull/688) [`ea92518e`](https://github.com/worktile/plait/commit/ea92518e5b1a1fea4e165a43d1a5fbfe1978749a) Thanks [@WBbug](https://github.com/WBbug)! - remove same point

## 0.43.0

### Patch Changes

-   [#687](https://github.com/worktile/plait/pull/687) [`016eec25`](https://github.com/worktile/plait/commit/016eec25358481843cbf9bc7efb3deb4096861f4) Thanks [@WBbug](https://github.com/WBbug)! - fix can't paste text

## 0.42.0

### Minor Changes

-   [`3f823bf8`](https://github.com/worktile/plait/commit/3f823bf8f5bdb7aef7147a4e4d0fe73382e9f479) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove tolerance in transformPointToConnection

## 0.41.0

### Minor Changes

-   [`1c3e4b05`](https://github.com/worktile/plait/commit/1c3e4b0538adb420a6d61b618878f58595c78084) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support tolerance in transformPointToConnection method

*   [#685](https://github.com/worktile/plait/pull/685) [`87345e28`](https://github.com/worktile/plait/commit/87345e28fd82cab643bf2bb0f7679d2c6c8da4d0) Thanks [@WBbug](https://github.com/WBbug)! - create fake element

### Patch Changes

-   [#684](https://github.com/worktile/plait/pull/684) [`20fe849a`](https://github.com/worktile/plait/commit/20fe849a3915cc767db3ee470d1f73783835a146) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add insertGeometryByVector and connectLineToGeometry

*   [#683](https://github.com/worktile/plait/pull/683) [`2b991d4d`](https://github.com/worktile/plait/commit/2b991d4d81b5d95ed704753b5ceca609ded60fe5) Thanks [@WBbug](https://github.com/WBbug)! - fix align

## 0.40.0

### Minor Changes

-   [#678](https://github.com/worktile/plait/pull/678) [`ffb87367`](https://github.com/worktile/plait/commit/ffb8736734fee28d4af881fb1079da23000af784) Thanks [@WBbug](https://github.com/WBbug)! - change bound line when geometry shape change

*   [#677](https://github.com/worktile/plait/pull/677) [`af8b682e`](https://github.com/worktile/plait/commit/af8b682e309c70ffbcb0f84ee028fe4bcfc96941) Thanks [@WBbug](https://github.com/WBbug)! - change text moving style

-   [`07eaf04d`](https://github.com/worktile/plait/commit/07eaf04d7a74f1b9fc67e5822ba01bf5e7e8e469) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add afterChange method and move the timing of change event trigging to afterChange
    overriding the afterChange method of board can handle some things between the component update and the component triggering the change event.

*   [#682](https://github.com/worktile/plait/pull/682) [`7ff83a5f`](https://github.com/worktile/plait/commit/7ff83a5fae97f3b770aab04b7eb05bc3f7541ba6) Thanks [@WBbug](https://github.com/WBbug)! - add collect refs

-   [#675](https://github.com/worktile/plait/pull/675) [`64fdf4a8`](https://github.com/worktile/plait/commit/64fdf4a8b93b46c82bf03f018906daa15466551e) Thanks [@WBbug](https://github.com/WBbug)! - fix draw wrong shape

*   [#674](https://github.com/worktile/plait/pull/674) [`804f9348`](https://github.com/worktile/plait/commit/804f9348179975840d9ef6a12e54e94159a1cb3a) Thanks [@WBbug](https://github.com/WBbug)! - support move text

-   [#672](https://github.com/worktile/plait/pull/672) [`8198fdbf`](https://github.com/worktile/plait/commit/8198fdbfaee5d61a593d5f6acf04c82338f936de) Thanks [@WBbug](https://github.com/WBbug)! - support all points align

*   [#681](https://github.com/worktile/plait/pull/681) [`98ea1c1a`](https://github.com/worktile/plait/commit/98ea1c1aa18a48ca89a66e040a523b8d30c18704) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add toScreenPoint method
    add toSVGScreenPoint method

### Patch Changes

-   [#676](https://github.com/worktile/plait/pull/676) [`4f697f90`](https://github.com/worktile/plait/commit/4f697f909cc9852c89b9e5aed815ead07bafb02b) Thanks [@WBbug](https://github.com/WBbug)! - export plugin key

*   [#680](https://github.com/worktile/plait/pull/680) [`336a793d`](https://github.com/worktile/plait/commit/336a793d27810675b3457dfa93efd667875db465) Thanks [@WBbug](https://github.com/WBbug)! - use handle ref points

## 0.39.0

### Minor Changes

-   [#670](https://github.com/worktile/plait/pull/670) [`c87d653b`](https://github.com/worktile/plait/commit/c87d653bea2b9b6fcf76df1ad258796f82668b77) Thanks [@WBbug](https://github.com/WBbug)! - optimize geometry create

### Patch Changes

-   [#671](https://github.com/worktile/plait/pull/671) [`16f13f1a`](https://github.com/worktile/plait/commit/16f13f1a937d5c7cf687ccfe1b13ff48fcd535df) Thanks [@WBbug](https://github.com/WBbug)! - fix create wrong

## 0.38.0

### Minor Changes

-   [#669](https://github.com/worktile/plait/pull/669) [`50e9fa9f`](https://github.com/worktile/plait/commit/50e9fa9f18e20c0fda047e7a64d0e1275cb0f216) Thanks [@WBbug](https://github.com/WBbug)! - optimize create text

## 0.37.0

### Minor Changes

-   [#667](https://github.com/worktile/plait/pull/667) [`019c29fb`](https://github.com/worktile/plait/commit/019c29fbf41b755b8505b26c723732de4e4ac474) Thanks [@WBbug](https://github.com/WBbug)! - optimize memorize line

*   [#666](https://github.com/worktile/plait/pull/666) [`74e1b85a`](https://github.com/worktile/plait/commit/74e1b85a91ba4edce8218e34b89ad03e58f4227d) Thanks [@WBbug](https://github.com/WBbug)! - get common transform

-   [`2ca2c657`](https://github.com/worktile/plait/commit/2ca2c65710c278d3199ef62be45fef779ad17121) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move drawEmoji hook to options
    solve align and distribute line can not show

*   [`9562df03`](https://github.com/worktile/plait/commit/9562df03c7a1b5edd80090f1a97a09572dec30fc) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support line auto-complete in image element
    hide active host on moving

-   [#668](https://github.com/worktile/plait/pull/668) [`2d920c78`](https://github.com/worktile/plait/commit/2d920c782b4c9dfbc4956edc256b689a600a28d9) Thanks [@WBbug](https://github.com/WBbug)! - optimize text memorize

## 0.36.0

### Minor Changes

-   [#662](https://github.com/worktile/plait/pull/662) [`c838a6fb`](https://github.com/worktile/plait/commit/c838a6fb695d1953bc1a485fc43999e5f8d853c8) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line auto complete opacity and diameter

*   [#663](https://github.com/worktile/plait/pull/663) [`5db82bd0`](https://github.com/worktile/plait/commit/5db82bd0c196b3311d742a2ffb9c92800468f359) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move cursor class enum to core
    improve line auto complete reaction

-   [#652](https://github.com/worktile/plait/pull/652) [`d1c1bd49`](https://github.com/worktile/plait/commit/d1c1bd495d3daad9a3f44df552b996f7dc6b5bad) Thanks [@WBbug](https://github.com/WBbug)! - support use memorize

*   [#656](https://github.com/worktile/plait/pull/656) [`9355246d`](https://github.com/worktile/plait/commit/9355246da73dd3c8387d355936c14f091979808f) Thanks [@WBbug](https://github.com/WBbug)! - support memorize shape

-   [`d8a765c3`](https://github.com/worktile/plait/commit/d8a765c33f44f5df6fd9dbf0b88f8d0a48368204) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add readonly condition before edit board

*   [#658](https://github.com/worktile/plait/pull/658) [`a8fe6593`](https://github.com/worktile/plait/commit/a8fe65932fa5e499223a83fd4a74cf6a480a0953) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move active g to element active host
    replace mouse event with pointer event in with-abstract-resize

-   [`75b8285b`](https://github.com/worktile/plait/commit/75b8285b31ad49e11de55d0231fb47384d5b744a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename with-auto-complete to with-line-auto-autocomplete

*   [#653](https://github.com/worktile/plait/pull/653) [`a6f4faa4`](https://github.com/worktile/plait/commit/a6f4faa49e627ba598c379192e9bd625d7a61d4f) Thanks [@WBbug](https://github.com/WBbug)! - support text properties memorize

-   [#660](https://github.com/worktile/plait/pull/660) [`dc6c7c89`](https://github.com/worktile/plait/commit/dc6c7c89aa98d021060cfa02d530685892f38359) Thanks [@WBbug](https://github.com/WBbug)! - change auto complete style

### Patch Changes

-   [`7ad7f5be`](https://github.com/worktile/plait/commit/7ad7f5be8645dd604602c109a0445c29b1b1007a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - generate line active only by selected state

*   [#665](https://github.com/worktile/plait/pull/665) [`27d735f0`](https://github.com/worktile/plait/commit/27d735f06db6d078caf0ec74d57146668e933e3a) Thanks [@WBbug](https://github.com/WBbug)! - adjust arrow

-   [#664](https://github.com/worktile/plait/pull/664) [`6c4973b4`](https://github.com/worktile/plait/commit/6c4973b4c0ba73fa9f7404f3cd7f9b28faff3ce9) Thanks [@WBbug](https://github.com/WBbug)! - add point when points is one

*   [#655](https://github.com/worktile/plait/pull/655) [`cba170f1`](https://github.com/worktile/plait/commit/cba170f1c4c6cfb702c84a0c474f03085dd349ab) Thanks [@WBbug](https://github.com/WBbug)! - add hit area

## 0.35.0

## 0.34.0

### Minor Changes

-   [#650](https://github.com/worktile/plait/pull/650) [`930a284a`](https://github.com/worktile/plait/commit/930a284a598748a5f41f21f690fd6d82600c0079) Thanks [@WBbug](https://github.com/WBbug)! - add transform

### Patch Changes

-   [#651](https://github.com/worktile/plait/pull/651) [`cfd8d2eb`](https://github.com/worktile/plait/commit/cfd8d2eb222e26b2f78093be1d5972c8267b7b15) Thanks [@WBbug](https://github.com/WBbug)! - delete default stroke color

## 0.33.0

### Minor Changes

-   [#636](https://github.com/worktile/plait/pull/636) [`6c2a693b`](https://github.com/worktile/plait/commit/6c2a693b75c6637067e624f1386bb1da43d219c2) Thanks [@WBbug](https://github.com/WBbug)! - support auto complete

*   [#637](https://github.com/worktile/plait/pull/637) [`8d31241b`](https://github.com/worktile/plait/commit/8d31241b945c6b4362e9d057aaf52c2b420ad394) Thanks [@WBbug](https://github.com/WBbug)! - support change geometry style when change theme

-   [`385eebb2`](https://github.com/worktile/plait/commit/385eebb2601f718dcf9c4d3806c3d3ad34384a13) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update generator function name

*   [#645](https://github.com/worktile/plait/pull/645) [`d8de556b`](https://github.com/worktile/plait/commit/d8de556be0ae6e2e5c1987c003c50ae096562195) Thanks [@WBbug](https://github.com/WBbug)! - add LineAutoCompleteOptions

-   [#639](https://github.com/worktile/plait/pull/639) [`f73ba437`](https://github.com/worktile/plait/commit/f73ba437634400263b2fdce7269257eed2efa034) Thanks [@WBbug](https://github.com/WBbug)! - support transform shape

*   [#644](https://github.com/worktile/plait/pull/644) [`41887e53`](https://github.com/worktile/plait/commit/41887e535a39ef85773f53265891c455c78b20d7) Thanks [@WBbug](https://github.com/WBbug)! - change curve points

### Patch Changes

-   [`7967820b`](https://github.com/worktile/plait/commit/7967820b18f226d429902784b476fccc44e72577) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct line movable condition

*   [#638](https://github.com/worktile/plait/pull/638) [`4c265d6e`](https://github.com/worktile/plait/commit/4c265d6e97540e4c3266e87c32143108160c03c2) Thanks [@WBbug](https://github.com/WBbug)! - fix wrong import

-   [#641](https://github.com/worktile/plait/pull/641) [`85a03b00`](https://github.com/worktile/plait/commit/85a03b00a546bca47edeb1a062f5d5fd8e6743e9) Thanks [@WBbug](https://github.com/WBbug)! - fix can't align when moving

*   [#647](https://github.com/worktile/plait/pull/647) [`cf826c57`](https://github.com/worktile/plait/commit/cf826c57a5c9b475ab6d6ff4fe1e3ce503ba4003) Thanks [@WBbug](https://github.com/WBbug)! - add createDefaultLine

-   [#642](https://github.com/worktile/plait/pull/642) [`9bec7c26`](https://github.com/worktile/plait/commit/9bec7c2655ba1983ea7dcdad37d174d052894ed9) Thanks [@WBbug](https://github.com/WBbug)! - support align when create line

## 0.32.0

### Minor Changes

-   [#628](https://github.com/worktile/plait/pull/628) [`d41b1341`](https://github.com/worktile/plait/commit/d41b134155ddefeb82570c7202847423d733095d) Thanks [@WBbug](https://github.com/WBbug)! - optimize line when stroke wider

### Patch Changes

-   [`74641dae`](https://github.com/worktile/plait/commit/74641dae56bd04c9bbeefadf397def825691ecf1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve hit text logic

*   [#633](https://github.com/worktile/plait/pull/633) [`7d346602`](https://github.com/worktile/plait/commit/7d346602658c7de6123f30660ce7984e357ca82b) Thanks [@WBbug](https://github.com/WBbug)! - fix mask cover others

## 0.31.0

### Minor Changes

-   [#627](https://github.com/worktile/plait/pull/627) [`dfb55270`](https://github.com/worktile/plait/commit/dfb552706df93ba6797004c4746fb1aff3e45924) Thanks [@WBbug](https://github.com/WBbug)! - support resize by moving border

*   [#626](https://github.com/worktile/plait/pull/626) [`25d16ed9`](https://github.com/worktile/plait/commit/25d16ed9f2e39f0748cb7d7fe4c4d43736ed459a) Thanks [@WBbug](https://github.com/WBbug)! - adjust when resize line

-   [`a929b1e5`](https://github.com/worktile/plait/commit/a929b1e577c25811e33e77587c583c1773e18916) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct image hit logic and handle fill equals transparent issue

## 0.30.0

### Minor Changes

-   [`8eae35a8`](https://github.com/worktile/plait/commit/8eae35a8440b00f29d9349a8ad6ea87ae4cb01ce) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename isHitSelection to isRectangleHit

*   [#625](https://github.com/worktile/plait/pull/625) [`1bd7f3fd`](https://github.com/worktile/plait/commit/1bd7f3fdc63cf0a036af378f7d1b60adf3bf4673) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - optimize performance

-   [`882c5e1e`](https://github.com/worktile/plait/commit/882c5e1e247d5411c9f8f7527acad910301a479b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move cached element of focused image to common
    add override function isImageBindingAllowed

*   [#620](https://github.com/worktile/plait/pull/620) [`c02e846c`](https://github.com/worktile/plait/commit/c02e846c615afe44d474da5eaf97da93646c045a) Thanks [@WBbug](https://github.com/WBbug)! - add a-star algorithms

-   [#624](https://github.com/worktile/plait/pull/624) [`51591399`](https://github.com/worktile/plait/commit/515913995e35f9567c1125c18fcb427b9d8817db) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove range interface and remove ranges from selection

*   [#623](https://github.com/worktile/plait/pull/623) [`0c643203`](https://github.com/worktile/plait/commit/0c643203a183e4bbe73e38225c5c2804545e2b56) Thanks [@WBbug](https://github.com/WBbug)! - add createDefaultFlowchart function

-   [`09c7083a`](https://github.com/worktile/plait/commit/09c7083af9f52ee6b6bef70dad99c68da4ad1e3e) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add overridable function isHit

*   [#624](https://github.com/worktile/plait/pull/624) [`51591399`](https://github.com/worktile/plait/commit/515913995e35f9567c1125c18fcb427b9d8817db) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use isHit and isRectangle to distinguish hit solid element or hit rectangle area of element

## 0.29.0

### Minor Changes

-   [#614](https://github.com/worktile/plait/pull/614) [`953f02c3`](https://github.com/worktile/plait/commit/953f02c34f5f375e8a9ec2dc412e290c1a50708f) Thanks [@WBbug](https://github.com/WBbug)! - add flowchart

*   [#616](https://github.com/worktile/plait/pull/616) [`65b8e0cc`](https://github.com/worktile/plait/commit/65b8e0cc2bf26eea007806ce1d15c5d1fe7cbb0d) Thanks [@WBbug](https://github.com/WBbug)! - change text position

-   [#613](https://github.com/worktile/plait/pull/613) [`3f627f05`](https://github.com/worktile/plait/commit/3f627f052a0e3f15f1cb0a13234f021d5e0ed750) Thanks [@WBbug](https://github.com/WBbug)! - add flowchart type

*   [#615](https://github.com/worktile/plait/pull/615) [`a0acf6ee`](https://github.com/worktile/plait/commit/a0acf6eee19c7b23fcae5d6ad5b19bf62d091afc) Thanks [@WBbug](https://github.com/WBbug)! - change text position

### Patch Changes

-   [#617](https://github.com/worktile/plait/pull/617) [`18cbb02c`](https://github.com/worktile/plait/commit/18cbb02c62cb6e0529fd38cdf2f852becdebe36e) Thanks [@WBbug](https://github.com/WBbug)! - add source judge when draw oneSideArrow

## 0.28.0

### Minor Changes

-   release 0.28.0

## 0.1.0

### Minor Changes

-   [#512](https://github.com/worktile/plait/pull/512) [`20bef551`](https://github.com/worktile/plait/commit/20bef551c247029b99008b7eb79be632c088a981) Thanks [@WBbug](https://github.com/WBbug)! - add mock data, able to draw rectangle

*   [`653109b8`](https://github.com/worktile/plait/commit/653109b836c5707ec03714a801e3a167ad4e6263) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - handle touch target to avoid touch move event not fire

-   [#513](https://github.com/worktile/plait/pull/513) [`46f5c3d8`](https://github.com/worktile/plait/commit/46f5c3d8a421b5e93ac0738b7bc061fd004f3d13) Thanks [@WBbug](https://github.com/WBbug)! - change attribute name

*   [#590](https://github.com/worktile/plait/pull/590) [`3280fac4`](https://github.com/worktile/plait/commit/3280fac4d2b7425e8881539c70c1cdb731afab81) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getTangentSlope and getVectorBySlope for ellipse
    improve ellipse connection handle direction
    improve triangle、trapezoid、right-arrow、left-arrow connection handle direction

-   [#602](https://github.com/worktile/plait/pull/602) [`2921da67`](https://github.com/worktile/plait/commit/2921da670b8726846222260acaa2f64cf6b60e2e) Thanks [@WBbug](https://github.com/WBbug)! - add some geometry

*   [#515](https://github.com/worktile/plait/pull/515) [`636d00be`](https://github.com/worktile/plait/commit/636d00bef8c3342271e22727638687ec09480925) Thanks [@WBbug](https://github.com/WBbug)! - add textManage in geometry

-   [#532](https://github.com/worktile/plait/pull/532) [`a7dfd850`](https://github.com/worktile/plait/commit/a7dfd850732c43f99aaff4e336bcda16768b93c0) Thanks [@WBbug](https://github.com/WBbug)! - support keyDown edit text

*   [#580](https://github.com/worktile/plait/pull/580) [`c864a112`](https://github.com/worktile/plait/commit/c864a112ff7407803ccb81fc8232107a4fc6bb2a) Thanks [@WBbug](https://github.com/WBbug)! - support fix ratio when resize

-   [#527](https://github.com/worktile/plait/pull/527) [`d844d29b`](https://github.com/worktile/plait/commit/d844d29badb86579b09838d9a3f3782b17905656) Thanks [@WBbug](https://github.com/WBbug)! - add cursor style

*   [`b8c9d871`](https://github.com/worktile/plait/commit/b8c9d8718f02af6a15161b044ba7cc6c6a6990a9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - do not show resize handle for geometry when isSelectionMoving is true
    do not show resize handle for geometry text when text is editing

-   [`96b9a236`](https://github.com/worktile/plait/commit/96b9a236b52207766627bbca357b64957e9e4c37) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add GeometryThreshold constant
    fix text foreign object width less 0 error

*   [#550](https://github.com/worktile/plait/pull/550) [`d0a1452a`](https://github.com/worktile/plait/commit/d0a1452a2c1bb0025442e5a9a0f6bc84257cf97d) Thanks [@WBbug](https://github.com/WBbug)! - support reaction on geometry

-   [#547](https://github.com/worktile/plait/pull/547) [`369dcdf7`](https://github.com/worktile/plait/commit/369dcdf789f8f60cac144e483c761a5dc0006707) Thanks [@WBbug](https://github.com/WBbug)! - delete text when don't have text

*   [#528](https://github.com/worktile/plait/pull/528) [`d582724f`](https://github.com/worktile/plait/commit/d582724f80e0499360c80aa797e22012eebf783f) Thanks [@WBbug](https://github.com/WBbug)! - set selection when create

-   [#566](https://github.com/worktile/plait/pull/566) [`88cb1aaf`](https://github.com/worktile/plait/commit/88cb1aafd8e0f4a437d61961822280a7d9c07b8f) Thanks [@WBbug](https://github.com/WBbug)! - add get line TextEditors

*   [#540](https://github.com/worktile/plait/pull/540) [`67052db8`](https://github.com/worktile/plait/commit/67052db87e352fbf691ad2bc0904b22d3f2e1b86) Thanks [@WBbug](https://github.com/WBbug)! - set nearest point when close to center point

-   [#538](https://github.com/worktile/plait/pull/538) [`4103169e`](https://github.com/worktile/plait/commit/4103169e769bb833166d131386cd4fd0116490de) Thanks [@WBbug](https://github.com/WBbug)! - cancel active when resizing line and add active when end resizing

*   [#546](https://github.com/worktile/plait/pull/546) [`ce969afa`](https://github.com/worktile/plait/commit/ce969afabb146f3d0be01083e59c28f868d16a3c) Thanks [@WBbug](https://github.com/WBbug)! - add other geometry shape

-   [#595](https://github.com/worktile/plait/pull/595) [`5ce123df`](https://github.com/worktile/plait/commit/5ce123dfcd05e55b2e374ace3d3969c5f6882d8b) Thanks [@WBbug](https://github.com/WBbug)! - add arrows

*   [#548](https://github.com/worktile/plait/pull/548) [`b52dadc3`](https://github.com/worktile/plait/commit/b52dadc3ca405b343bd8f48d8cb2d95776df9f2e) Thanks [@WBbug](https://github.com/WBbug)! - add text mask

-   [#569](https://github.com/worktile/plait/pull/569) [`fa40539b`](https://github.com/worktile/plait/commit/fa40539bd764add1936e4fd5a9f27bf2f11965de) Thanks [@WBbug](https://github.com/WBbug)! - support straight line

*   [`5e4c5d25`](https://github.com/worktile/plait/commit/5e4c5d25a3797e9f77d9efad2b6ad7016fa59b11) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve geometry drawing style

-   [#525](https://github.com/worktile/plait/pull/525) [`3acce6c4`](https://github.com/worktile/plait/commit/3acce6c49c8be1e5f2942704e7a0093866952e9c) Thanks [@WBbug](https://github.com/WBbug)! - support drag to create text and forbidden draw text

*   [#517](https://github.com/worktile/plait/pull/517) [`23d3e932`](https://github.com/worktile/plait/commit/23d3e932663428a3e3b9ca67eb6940e9026269e4) Thanks [@WBbug](https://github.com/WBbug)! - support drag to create text

-   [#551](https://github.com/worktile/plait/pull/551) [`5889c29f`](https://github.com/worktile/plait/commit/5889c29f58d528ccc5faf8433aa3b3a0d3f68717) Thanks [@WBbug](https://github.com/WBbug)! - change name

*   [`3f8d541a`](https://github.com/worktile/plait/commit/3f8d541a6b7fa2257e42ce9048f9e4eff8f255e4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - select elements which were inserted from clipboard

-   [#544](https://github.com/worktile/plait/pull/544) [`425d323b`](https://github.com/worktile/plait/commit/425d323ba02873f709cf5a41698bec197342485a) Thanks [@WBbug](https://github.com/WBbug)! - support add text on line

*   [#521](https://github.com/worktile/plait/pull/521) [`ddb416f4`](https://github.com/worktile/plait/commit/ddb416f4ad33b53cbed7d6257b834c3b2108b688) Thanks [@WBbug](https://github.com/WBbug)! - support wrap line when has autoSize

-   [#576](https://github.com/worktile/plait/pull/576) [`72ab4080`](https://github.com/worktile/plait/commit/72ab4080bf418bc2e432cd26ffcfa9e9d6826d9f) Thanks [@WBbug](https://github.com/WBbug)! - support set line source marker

*   [#563](https://github.com/worktile/plait/pull/563) [`c03256ab`](https://github.com/worktile/plait/commit/c03256abc4f929dc1ac4c66b8083a9fe46c05743) Thanks [@WBbug](https://github.com/WBbug)! - support line strokeLineDash

-   [`35bd204d`](https://github.com/worktile/plait/commit/35bd204d14045988163b9de7f3ad6ff0dabeed4a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename utils to common
    rename drawer to generator
    geometry support moving and active state

*   [`ab975ceb`](https://github.com/worktile/plait/commit/ab975ceba46293d77c46c453d3b0da7607b0ac3b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support copy and paste line and handle boundId

-   [#610](https://github.com/worktile/plait/pull/610) [`36f9027b`](https://github.com/worktile/plait/commit/36f9027b24670f66b774352d07bec7b6687f0ce2) Thanks [@WBbug](https://github.com/WBbug)! - support line able to connect image

*   [#594](https://github.com/worktile/plait/pull/594) [`9f4d1431`](https://github.com/worktile/plait/commit/9f4d1431f8639f752bb8ab865907070b4fed430f) Thanks [@WBbug](https://github.com/WBbug)! - adjust line and arrow direction

-   [#585](https://github.com/worktile/plait/pull/585) [`ba6d2eeb`](https://github.com/worktile/plait/commit/ba6d2eebcb0928a2637e57effe70447b36f5cd80) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line handle direction logic

*   [#603](https://github.com/worktile/plait/pull/603) [`e84c3f04`](https://github.com/worktile/plait/commit/e84c3f0406082b388215e3316e38a9ef75cd8b19) Thanks [@WBbug](https://github.com/WBbug)! - support image copy paste

-   [#601](https://github.com/worktile/plait/pull/601) [`ddd009c8`](https://github.com/worktile/plait/commit/ddd009c857c319b9680bf0395c7a490ac1f10ab2) Thanks [@WBbug](https://github.com/WBbug)! - support image

*   [#531](https://github.com/worktile/plait/pull/531) [`6f41359c`](https://github.com/worktile/plait/commit/6f41359c5e20162e0ce92eb34f9e0b396905d0df) Thanks [@WBbug](https://github.com/WBbug)! - support create and select line

-   [#596](https://github.com/worktile/plait/pull/596) [`9312e350`](https://github.com/worktile/plait/commit/9312e35038237c9b7b25330bab55d9371601a296) Thanks [@WBbug](https://github.com/WBbug)! - support curve

*   [#523](https://github.com/worktile/plait/pull/523) [`4ee0c2fb`](https://github.com/worktile/plait/commit/4ee0c2fbd8938ad37945a3263e0ac1b02eb89aa0) Thanks [@WBbug](https://github.com/WBbug)! - support setTextSize

-   [#609](https://github.com/worktile/plait/pull/609) [`46193f78`](https://github.com/worktile/plait/commit/46193f784b646fdd57817b855bd723b2d938f18e) Thanks [@WBbug](https://github.com/WBbug)! - support other lines

*   [#600](https://github.com/worktile/plait/pull/600) [`f248843b`](https://github.com/worktile/plait/commit/f248843be3562c4104aaaf5e1eb35d11eb4cbb4e) Thanks [@WBbug](https://github.com/WBbug)! - add docs

-   [`288d0483`](https://github.com/worktile/plait/commit/288d0483cade9ef3525c35e59ca6d71361bae1e2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove useless code and export draw style utils

*   [#599](https://github.com/worktile/plait/pull/599) [`bcdbf6ee`](https://github.com/worktile/plait/commit/bcdbf6eecc14140ae6bf8ca9d43580e4a4a8b22e) Thanks [@WBbug](https://github.com/WBbug)! - change name

-   [#597](https://github.com/worktile/plait/pull/597) [`3359fff9`](https://github.com/worktile/plait/commit/3359fff9c53b82cad6048e9b008264603497cd26) Thanks [@WBbug](https://github.com/WBbug)! - support add middle points in straight line

*   [#529](https://github.com/worktile/plait/pull/529) [`65e0167e`](https://github.com/worktile/plait/commit/65e0167e7e5247b5bca85a6ac14a325d4f9e680b) Thanks [@WBbug](https://github.com/WBbug)! - clear select after create

-   [#516](https://github.com/worktile/plait/pull/516) [`d878a467`](https://github.com/worktile/plait/commit/d878a467233b9f894a2fed562800eb6007cfbc3e) Thanks [@WBbug](https://github.com/WBbug)! - support create rectangle

*   [#581](https://github.com/worktile/plait/pull/581) [`ae4c3174`](https://github.com/worktile/plait/commit/ae4c31740c21350501b6ba4c117525a1c27cbec6) Thanks [@WBbug](https://github.com/WBbug)! - change draw outer selection and draw line-active

-   [`d8a77123`](https://github.com/worktile/plait/commit/d8a771232a4fc8539abc2408646b55834af2b00c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw line support resize

*   [#565](https://github.com/worktile/plait/pull/565) [`4591b267`](https://github.com/worktile/plait/commit/4591b267647a9b9d959c384b2e45cf796d75687a) Thanks [@WBbug](https://github.com/WBbug)! - change mind creation

-   [`2300b4f7`](https://github.com/worktile/plait/commit/2300b4f7853b033df85a7e01b837a810bb5453ec) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add override function getDeletedFragment and handle deleted element by the return result of getDeletedFragment

*   [`ba8e59c4`](https://github.com/worktile/plait/commit/ba8e59c4c6c7180ea3b9b7ec31a58075dd57f1ff) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw geometry support resize

-   [`42cdd3bd`](https://github.com/worktile/plait/commit/42cdd3bd692712c6a117b780a135fff863e4abed) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support draw-element copy and paste

*   [`f2b506ee`](https://github.com/worktile/plait/commit/f2b506ee18e614b9a5087ae64dd0188b5f80439c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - setFragment support type property
    handle bound geometry element for line element

-   [#561](https://github.com/worktile/plait/pull/561) [`5cceee93`](https://github.com/worktile/plait/commit/5cceee9339383327662494d043f031398629dc40) Thanks [@WBbug](https://github.com/WBbug)! - support stroke style

*   [`aedbae54`](https://github.com/worktile/plait/commit/aedbae5464735592f7682335c14cf1e733b9e46d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update geometry stroke width generate logic

-   [#536](https://github.com/worktile/plait/pull/536) [`abf36572`](https://github.com/worktile/plait/commit/abf365723493220ae3c06461a93a38935272e1c7) Thanks [@WBbug](https://github.com/WBbug)! - support line bound geometry

*   [#598](https://github.com/worktile/plait/pull/598) [`b4cac7ac`](https://github.com/worktile/plait/commit/b4cac7ac06b4b4f671646310c19d4fe4869a1e53) Thanks [@WBbug](https://github.com/WBbug)! - support curve with custom points

-   [#589](https://github.com/worktile/plait/pull/589) [`1af013ed`](https://github.com/worktile/plait/commit/1af013edf83f5499314ead60424eaab23fb1764e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support standalone component

*   [#606](https://github.com/worktile/plait/pull/606) [`982f3f73`](https://github.com/worktile/plait/commit/982f3f73c9a271de414e22d31267cfca682948cb) Thanks [@WBbug](https://github.com/WBbug)! - handle image copy

-   [`39953c5f`](https://github.com/worktile/plait/commit/39953c5f8cac3f62b8418a9e46e33868c2b79794) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modify autoSize when resize plait text

*   [#570](https://github.com/worktile/plait/pull/570) [`603767ce`](https://github.com/worktile/plait/commit/603767ce4824b4683bfb61a277487ab9e74d8157) Thanks [@WBbug](https://github.com/WBbug)! - support some arrows

-   [#526](https://github.com/worktile/plait/pull/526) [`9b2cc192`](https://github.com/worktile/plait/commit/9b2cc192c0dca93aedb51b489f6d11e98e1ba6d5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add common with resize and common active generator

*   [`df94abc0`](https://github.com/worktile/plait/commit/df94abc0a5957e868844fa541a60045b404a84d6) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line arrow drawing

-   [`06a3a57d`](https://github.com/worktile/plait/commit/06a3a57deac23520b9a0b535e27ca7aaf1f0ef8b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - `draw`: support draw elements delete
    `core`: invoke deleteFragment when use press delete or backspace

*   [#520](https://github.com/worktile/plait/pull/520) [`1ae7b8ac`](https://github.com/worktile/plait/commit/1ae7b8ac98e9bb3da0b97a768525ef1e3639842d) Thanks [@WBbug](https://github.com/WBbug)! - support geometry edit text

-   [#534](https://github.com/worktile/plait/pull/534) [`ca2b06aa`](https://github.com/worktile/plait/commit/ca2b06aaad052f352c56f1b323f721d35fd2c854) Thanks [@WBbug](https://github.com/WBbug)! - support draw arrow

*   [`6584bc3f`](https://github.com/worktile/plait/commit/6584bc3ffd5370c6409267ec2a2ab610809e9227) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - redraw line when bounded elements changed

-   [#537](https://github.com/worktile/plait/pull/537) [`28a379d9`](https://github.com/worktile/plait/commit/28a379d965550c11c32bd24ab09b71d9ed8eca3b) Thanks [@WBbug](https://github.com/WBbug)! - support change bound when resize

### Patch Changes

-   [#592](https://github.com/worktile/plait/pull/592) [`832689e4`](https://github.com/worktile/plait/commit/832689e4b0d41c78136b33bc79244e01c670c24f) Thanks [@Maple13](https://github.com/Maple13)! - build: update peerDependencies

*   [#608](https://github.com/worktile/plait/pull/608) [`6805a1ad`](https://github.com/worktile/plait/commit/6805a1adb7470f49c0f25311b721107cc9c9769e) Thanks [@WBbug](https://github.com/WBbug)! - add handle judge

-   [`ad7e641c`](https://github.com/worktile/plait/commit/ad7e641c625e595f715350ac8b44e80e14f2d826) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update textHeight when resize geometry

*   [#611](https://github.com/worktile/plait/pull/611) [`9e2780c6`](https://github.com/worktile/plait/commit/9e2780c67d92945f7efde65f2a75f2e9f1847a83) Thanks [@WBbug](https://github.com/WBbug)! - add line element which bound line ,when delete

-   [`686d6973`](https://github.com/worktile/plait/commit/686d697307738441a6040fb7fe25eefd4da0f062) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add align function entry

*   [#558](https://github.com/worktile/plait/pull/558) [`022d49fe`](https://github.com/worktile/plait/commit/022d49fe11ec3e41156bcb034d1920866e7ff007) Thanks [@WBbug](https://github.com/WBbug)! - pointer down set text

-   [#578](https://github.com/worktile/plait/pull/578) [`85a99741`](https://github.com/worktile/plait/commit/85a9974106769b777ca805c372c795765937f463) Thanks [@WBbug](https://github.com/WBbug)! - add stroke line dash

*   [#553](https://github.com/worktile/plait/pull/553) [`e4f5dc4a`](https://github.com/worktile/plait/commit/e4f5dc4a957376e4e78c5b73762ee0796db4fa93) Thanks [@WBbug](https://github.com/WBbug)! - normalize points when pressing shift

-   [`06521543`](https://github.com/worktile/plait/commit/065215431516fce35a47919fff1f9caeece38491) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - assign multiple active stroke opacity 0.5
    correct isMoving condition for line

*   [`3831ae7b`](https://github.com/worktile/plait/commit/3831ae7ba5ac1378be5d1c86f737b1fb6b7a029f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update text rectangle

-   [`abaec9c7`](https://github.com/worktile/plait/commit/abaec9c7333c6675ab6b12277f868cfef3bb6746) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use [replaceWith] replace appendChild to avoid g position update when edit text

*   [#605](https://github.com/worktile/plait/pull/605) [`ebb02083`](https://github.com/worktile/plait/commit/ebb02083e75124e74485d399d7258125cdb818bb) Thanks [@WBbug](https://github.com/WBbug)! - add isAlign

-   [#556](https://github.com/worktile/plait/pull/556) [`2fd88fb1`](https://github.com/worktile/plait/commit/2fd88fb1fb937e9c117f91042313edc72218a66c) Thanks [@WBbug](https://github.com/WBbug)! - cancel draw when is text

*   [`3ecaf08e`](https://github.com/worktile/plait/commit/3ecaf08eb323aa9a7e549753569da4f34f8ea1c2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - allow move line when selected line and it's bound element

-   [#555](https://github.com/worktile/plait/pull/555) [`3d5e78b7`](https://github.com/worktile/plait/commit/3d5e78b7abed9f55397947cfb586b36a4aeae5ef) Thanks [@WBbug](https://github.com/WBbug)! - add line text maxWidth

*   [#573](https://github.com/worktile/plait/pull/573) [`0ddc94fd`](https://github.com/worktile/plait/commit/0ddc94fd7fb4462fcb21689084dca03eaaa27930) Thanks [@WBbug](https://github.com/WBbug)! - change mask

-   [#591](https://github.com/worktile/plait/pull/591) [`60c8f847`](https://github.com/worktile/plait/commit/60c8f847600edf90cc0a510b17a8f39dd765be4c) Thanks [@WBbug](https://github.com/WBbug)! - fix mind point

*   [#579](https://github.com/worktile/plait/pull/579) [`277272bf`](https://github.com/worktile/plait/commit/277272bfa49fa836059d5a97cb724d663b8cb6f2) Thanks [@WBbug](https://github.com/WBbug)! - use new id when draw mask

-   [#571](https://github.com/worktile/plait/pull/571) [`73dbe42f`](https://github.com/worktile/plait/commit/73dbe42f484eb6c7536024822322b62a5c3fd44c) Thanks [@WBbug](https://github.com/WBbug)! - add LineHandleKey

*   [`66e56446`](https://github.com/worktile/plait/commit/66e564463cf25f793752751b977609cf7429f177) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove default selection and reset selection when enter edit

-   [#587](https://github.com/worktile/plait/pull/587) [`89116358`](https://github.com/worktile/plait/commit/89116358655c292917b8b7a0bbd228296012028e) Thanks [@WBbug](https://github.com/WBbug)! - add some geometry

*   [#568](https://github.com/worktile/plait/pull/568) [`5303802b`](https://github.com/worktile/plait/commit/5303802b50396165663db5b72d82fd720ac89b00) Thanks [@WBbug](https://github.com/WBbug)! - add WithTextPluginKey in common

-   [#560](https://github.com/worktile/plait/pull/560) [`d3afb57c`](https://github.com/worktile/plait/commit/d3afb57ca84c1a54cb615eade0f95db9674becb9) Thanks [@WBbug](https://github.com/WBbug)! - set line active in active host

*   [#554](https://github.com/worktile/plait/pull/554) [`355454bb`](https://github.com/worktile/plait/commit/355454bb94985dc321d53f46d5b17ea7dfdea90a) Thanks [@WBbug](https://github.com/WBbug)! - clear ref after create

-   [#557](https://github.com/worktile/plait/pull/557) [`b6739b8a`](https://github.com/worktile/plait/commit/b6739b8ab0befed8983f1bd3b8736e1714187997) Thanks [@WBbug](https://github.com/WBbug)! - set line text when value change

*   [#577](https://github.com/worktile/plait/pull/577) [`5e0e0f84`](https://github.com/worktile/plait/commit/5e0e0f84b176b229a4105e7d4dca0b8df30b8635) Thanks [@WBbug](https://github.com/WBbug)! - change mind pointer

-   [`ec9c4216`](https://github.com/worktile/plait/commit/ec9c4216a40ff531a96b453a3a9f386170e0a97d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix alignment property display in editing

*   [`931dfc59`](https://github.com/worktile/plait/commit/931dfc5975f380b4e81378416349df4fb2ee927b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - return zero when geometry is text

-   [#567](https://github.com/worktile/plait/pull/567) [`1e852767`](https://github.com/worktile/plait/commit/1e852767888f7ca1b1b42554d488a42ed3aa08a0) Thanks [@WBbug](https://github.com/WBbug)! - export draw component

## 0.1.0-next.14

### Patch Changes

-   [#611](https://github.com/worktile/plait/pull/611) [`9e2780c6`](https://github.com/worktile/plait/commit/9e2780c67d92945f7efde65f2a75f2e9f1847a83) Thanks [@WBbug](https://github.com/WBbug)! - add line element which bound line ,when delete

## 0.1.0-next.13

### Minor Changes

-   [#602](https://github.com/worktile/plait/pull/602) [`2921da67`](https://github.com/worktile/plait/commit/2921da670b8726846222260acaa2f64cf6b60e2e) Thanks [@WBbug](https://github.com/WBbug)! - add some geometry

*   [#595](https://github.com/worktile/plait/pull/595) [`5ce123df`](https://github.com/worktile/plait/commit/5ce123dfcd05e55b2e374ace3d3969c5f6882d8b) Thanks [@WBbug](https://github.com/WBbug)! - add arrows

-   [#610](https://github.com/worktile/plait/pull/610) [`36f9027b`](https://github.com/worktile/plait/commit/36f9027b24670f66b774352d07bec7b6687f0ce2) Thanks [@WBbug](https://github.com/WBbug)! - support line able to connect image

*   [#594](https://github.com/worktile/plait/pull/594) [`9f4d1431`](https://github.com/worktile/plait/commit/9f4d1431f8639f752bb8ab865907070b4fed430f) Thanks [@WBbug](https://github.com/WBbug)! - adjust line and arrow direction

-   [#603](https://github.com/worktile/plait/pull/603) [`e84c3f04`](https://github.com/worktile/plait/commit/e84c3f0406082b388215e3316e38a9ef75cd8b19) Thanks [@WBbug](https://github.com/WBbug)! - support image copy paste

*   [#601](https://github.com/worktile/plait/pull/601) [`ddd009c8`](https://github.com/worktile/plait/commit/ddd009c857c319b9680bf0395c7a490ac1f10ab2) Thanks [@WBbug](https://github.com/WBbug)! - support image

-   [#596](https://github.com/worktile/plait/pull/596) [`9312e350`](https://github.com/worktile/plait/commit/9312e35038237c9b7b25330bab55d9371601a296) Thanks [@WBbug](https://github.com/WBbug)! - support curve

*   [#609](https://github.com/worktile/plait/pull/609) [`46193f78`](https://github.com/worktile/plait/commit/46193f784b646fdd57817b855bd723b2d938f18e) Thanks [@WBbug](https://github.com/WBbug)! - support other lines

-   [#600](https://github.com/worktile/plait/pull/600) [`f248843b`](https://github.com/worktile/plait/commit/f248843be3562c4104aaaf5e1eb35d11eb4cbb4e) Thanks [@WBbug](https://github.com/WBbug)! - add docs

*   [#599](https://github.com/worktile/plait/pull/599) [`bcdbf6ee`](https://github.com/worktile/plait/commit/bcdbf6eecc14140ae6bf8ca9d43580e4a4a8b22e) Thanks [@WBbug](https://github.com/WBbug)! - change name

-   [#597](https://github.com/worktile/plait/pull/597) [`3359fff9`](https://github.com/worktile/plait/commit/3359fff9c53b82cad6048e9b008264603497cd26) Thanks [@WBbug](https://github.com/WBbug)! - support add middle points in straight line

*   [#598](https://github.com/worktile/plait/pull/598) [`b4cac7ac`](https://github.com/worktile/plait/commit/b4cac7ac06b4b4f671646310c19d4fe4869a1e53) Thanks [@WBbug](https://github.com/WBbug)! - support curve with custom points

-   [#589](https://github.com/worktile/plait/pull/589) [`1af013ed`](https://github.com/worktile/plait/commit/1af013edf83f5499314ead60424eaab23fb1764e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support standalone component

*   [#606](https://github.com/worktile/plait/pull/606) [`982f3f73`](https://github.com/worktile/plait/commit/982f3f73c9a271de414e22d31267cfca682948cb) Thanks [@WBbug](https://github.com/WBbug)! - handle image copy

### Patch Changes

-   [#608](https://github.com/worktile/plait/pull/608) [`6805a1ad`](https://github.com/worktile/plait/commit/6805a1adb7470f49c0f25311b721107cc9c9769e) Thanks [@WBbug](https://github.com/WBbug)! - add handle judge

*   [#605](https://github.com/worktile/plait/pull/605) [`ebb02083`](https://github.com/worktile/plait/commit/ebb02083e75124e74485d399d7258125cdb818bb) Thanks [@WBbug](https://github.com/WBbug)! - add isAlign

## 0.1.0-next.12

### Minor Changes

-   [#590](https://github.com/worktile/plait/pull/590) [`3280fac4`](https://github.com/worktile/plait/commit/3280fac4d2b7425e8881539c70c1cdb731afab81) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getTangentSlope and getVectorBySlope for ellipse
    improve ellipse connection handle direction
    improve triangle、trapezoid、right-arrow、left-arrow connection handle direction

*   [#585](https://github.com/worktile/plait/pull/585) [`ba6d2eeb`](https://github.com/worktile/plait/commit/ba6d2eebcb0928a2637e57effe70447b36f5cd80) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line handle direction logic

### Patch Changes

-   [#592](https://github.com/worktile/plait/pull/592) [`832689e4`](https://github.com/worktile/plait/commit/832689e4b0d41c78136b33bc79244e01c670c24f) Thanks [@Maple13](https://github.com/Maple13)! - build: update peerDependencies

*   [#591](https://github.com/worktile/plait/pull/591) [`60c8f847`](https://github.com/worktile/plait/commit/60c8f847600edf90cc0a510b17a8f39dd765be4c) Thanks [@WBbug](https://github.com/WBbug)! - fix mind point

-   [#587](https://github.com/worktile/plait/pull/587) [`89116358`](https://github.com/worktile/plait/commit/89116358655c292917b8b7a0bbd228296012028e) Thanks [@WBbug](https://github.com/WBbug)! - add some geometry

## 0.1.0-next.11

### Minor Changes

-   [#580](https://github.com/worktile/plait/pull/580) [`c864a112`](https://github.com/worktile/plait/commit/c864a112ff7407803ccb81fc8232107a4fc6bb2a) Thanks [@WBbug](https://github.com/WBbug)! - support fix ratio when resize

*   [`3f8d541a`](https://github.com/worktile/plait/commit/3f8d541a6b7fa2257e42ce9048f9e4eff8f255e4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - select elements which were inserted from clipboard

-   [#581](https://github.com/worktile/plait/pull/581) [`ae4c3174`](https://github.com/worktile/plait/commit/ae4c31740c21350501b6ba4c117525a1c27cbec6) Thanks [@WBbug](https://github.com/WBbug)! - change draw outer selection and draw line-active

*   [`f2b506ee`](https://github.com/worktile/plait/commit/f2b506ee18e614b9a5087ae64dd0188b5f80439c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - setFragment support type property
    handle bound geometry element for line element

### Patch Changes

-   [#579](https://github.com/worktile/plait/pull/579) [`277272bf`](https://github.com/worktile/plait/commit/277272bfa49fa836059d5a97cb724d663b8cb6f2) Thanks [@WBbug](https://github.com/WBbug)! - use new id when draw mask

*   [#577](https://github.com/worktile/plait/pull/577) [`5e0e0f84`](https://github.com/worktile/plait/commit/5e0e0f84b176b229a4105e7d4dca0b8df30b8635) Thanks [@WBbug](https://github.com/WBbug)! - change mind pointer

## 0.1.0-next.9

### Patch Changes

-   [#578](https://github.com/worktile/plait/pull/578) [`85a99741`](https://github.com/worktile/plait/commit/85a9974106769b777ca805c372c795765937f463) Thanks [@WBbug](https://github.com/WBbug)! - add stroke line dash

*   [`06521543`](https://github.com/worktile/plait/commit/065215431516fce35a47919fff1f9caeece38491) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - assign multiple active stroke opacity 0.5
    correct isMoving condition for line

-   [`931dfc59`](https://github.com/worktile/plait/commit/931dfc5975f380b4e81378416349df4fb2ee927b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - return zero when geometry is text

## 0.1.0-next.8

### Minor Changes

-   [`653109b8`](https://github.com/worktile/plait/commit/653109b836c5707ec03714a801e3a167ad4e6263) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - handle touch target to avoid touch move event not fire

*   [#576](https://github.com/worktile/plait/pull/576) [`72ab4080`](https://github.com/worktile/plait/commit/72ab4080bf418bc2e432cd26ffcfa9e9d6826d9f) Thanks [@WBbug](https://github.com/WBbug)! - support set line source marker

-   [`aedbae54`](https://github.com/worktile/plait/commit/aedbae5464735592f7682335c14cf1e733b9e46d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update geometry stroke width generate logic

*   [#570](https://github.com/worktile/plait/pull/570) [`603767ce`](https://github.com/worktile/plait/commit/603767ce4824b4683bfb61a277487ab9e74d8157) Thanks [@WBbug](https://github.com/WBbug)! - support some arrows

### Patch Changes

-   [`3831ae7b`](https://github.com/worktile/plait/commit/3831ae7ba5ac1378be5d1c86f737b1fb6b7a029f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update text rectangle

*   [#573](https://github.com/worktile/plait/pull/573) [`0ddc94fd`](https://github.com/worktile/plait/commit/0ddc94fd7fb4462fcb21689084dca03eaaa27930) Thanks [@WBbug](https://github.com/WBbug)! - change mask

-   [#571](https://github.com/worktile/plait/pull/571) [`73dbe42f`](https://github.com/worktile/plait/commit/73dbe42f484eb6c7536024822322b62a5c3fd44c) Thanks [@WBbug](https://github.com/WBbug)! - add LineHandleKey

## 0.1.0-next.7

### Minor Changes

-   [#569](https://github.com/worktile/plait/pull/569) [`fa40539b`](https://github.com/worktile/plait/commit/fa40539bd764add1936e4fd5a9f27bf2f11965de) Thanks [@WBbug](https://github.com/WBbug)! - support straight line

*   [`2300b4f7`](https://github.com/worktile/plait/commit/2300b4f7853b033df85a7e01b837a810bb5453ec) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add override function getDeletedFragment and handle deleted element by the return result of getDeletedFragment

### Patch Changes

-   [#568](https://github.com/worktile/plait/pull/568) [`5303802b`](https://github.com/worktile/plait/commit/5303802b50396165663db5b72d82fd720ac89b00) Thanks [@WBbug](https://github.com/WBbug)! - add WithTextPluginKey in common

## 0.1.0-next.6

### Minor Changes

-   [`288d0483`](https://github.com/worktile/plait/commit/288d0483cade9ef3525c35e59ca6d71361bae1e2) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove useless code and export draw style utils

## 0.1.0-next.5

### Minor Changes

-   [`ab975ceb`](https://github.com/worktile/plait/commit/ab975ceba46293d77c46c453d3b0da7607b0ac3b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support copy and paste line and handle boundId

## 0.1.0-next.4

### Minor Changes

-   [#566](https://github.com/worktile/plait/pull/566) [`88cb1aaf`](https://github.com/worktile/plait/commit/88cb1aafd8e0f4a437d61961822280a7d9c07b8f) Thanks [@WBbug](https://github.com/WBbug)! - add get line TextEditors

*   [`5e4c5d25`](https://github.com/worktile/plait/commit/5e4c5d25a3797e9f77d9efad2b6ad7016fa59b11) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve geometry drawing style

-   [#565](https://github.com/worktile/plait/pull/565) [`4591b267`](https://github.com/worktile/plait/commit/4591b267647a9b9d959c384b2e45cf796d75687a) Thanks [@WBbug](https://github.com/WBbug)! - change mind creation

*   [`df94abc0`](https://github.com/worktile/plait/commit/df94abc0a5957e868844fa541a60045b404a84d6) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line arrow drawing

### Patch Changes

-   [`66e56446`](https://github.com/worktile/plait/commit/66e564463cf25f793752751b977609cf7429f177) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove default selection and reset selection when enter edit

*   [#567](https://github.com/worktile/plait/pull/567) [`1e852767`](https://github.com/worktile/plait/commit/1e852767888f7ca1b1b42554d488a42ed3aa08a0) Thanks [@WBbug](https://github.com/WBbug)! - export draw component

## 0.1.0-next.3

### Minor Changes

-   [`b8c9d871`](https://github.com/worktile/plait/commit/b8c9d8718f02af6a15161b044ba7cc6c6a6990a9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - do not show resize handle for geometry when isSelectionMoving is true
    do not show resize handle for geometry text when text is editing

*   [#550](https://github.com/worktile/plait/pull/550) [`d0a1452a`](https://github.com/worktile/plait/commit/d0a1452a2c1bb0025442e5a9a0f6bc84257cf97d) Thanks [@WBbug](https://github.com/WBbug)! - support reaction on geometry

-   [#551](https://github.com/worktile/plait/pull/551) [`5889c29f`](https://github.com/worktile/plait/commit/5889c29f58d528ccc5faf8433aa3b3a0d3f68717) Thanks [@WBbug](https://github.com/WBbug)! - change name

*   [#563](https://github.com/worktile/plait/pull/563) [`c03256ab`](https://github.com/worktile/plait/commit/c03256abc4f929dc1ac4c66b8083a9fe46c05743) Thanks [@WBbug](https://github.com/WBbug)! - support line strokeLineDash

-   [#561](https://github.com/worktile/plait/pull/561) [`5cceee93`](https://github.com/worktile/plait/commit/5cceee9339383327662494d043f031398629dc40) Thanks [@WBbug](https://github.com/WBbug)! - support stroke style

### Patch Changes

-   [`ad7e641c`](https://github.com/worktile/plait/commit/ad7e641c625e595f715350ac8b44e80e14f2d826) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update textHeight when resize geometry

*   [#558](https://github.com/worktile/plait/pull/558) [`022d49fe`](https://github.com/worktile/plait/commit/022d49fe11ec3e41156bcb034d1920866e7ff007) Thanks [@WBbug](https://github.com/WBbug)! - pointer down set text

-   [#553](https://github.com/worktile/plait/pull/553) [`e4f5dc4a`](https://github.com/worktile/plait/commit/e4f5dc4a957376e4e78c5b73762ee0796db4fa93) Thanks [@WBbug](https://github.com/WBbug)! - normalize points when pressing shift

*   [`abaec9c7`](https://github.com/worktile/plait/commit/abaec9c7333c6675ab6b12277f868cfef3bb6746) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use [replaceWith] replace appendChild to avoid g position update when edit text

-   [#556](https://github.com/worktile/plait/pull/556) [`2fd88fb1`](https://github.com/worktile/plait/commit/2fd88fb1fb937e9c117f91042313edc72218a66c) Thanks [@WBbug](https://github.com/WBbug)! - cancel draw when is text

*   [#555](https://github.com/worktile/plait/pull/555) [`3d5e78b7`](https://github.com/worktile/plait/commit/3d5e78b7abed9f55397947cfb586b36a4aeae5ef) Thanks [@WBbug](https://github.com/WBbug)! - add line text maxWidth

-   [#560](https://github.com/worktile/plait/pull/560) [`d3afb57c`](https://github.com/worktile/plait/commit/d3afb57ca84c1a54cb615eade0f95db9674becb9) Thanks [@WBbug](https://github.com/WBbug)! - set line active in active host

*   [#554](https://github.com/worktile/plait/pull/554) [`355454bb`](https://github.com/worktile/plait/commit/355454bb94985dc321d53f46d5b17ea7dfdea90a) Thanks [@WBbug](https://github.com/WBbug)! - clear ref after create

-   [#557](https://github.com/worktile/plait/pull/557) [`b6739b8a`](https://github.com/worktile/plait/commit/b6739b8ab0befed8983f1bd3b8736e1714187997) Thanks [@WBbug](https://github.com/WBbug)! - set line text when value change

*   [`ec9c4216`](https://github.com/worktile/plait/commit/ec9c4216a40ff531a96b453a3a9f386170e0a97d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix alignment property display in editing

## 0.1.0-next.2

### Minor Changes

-   [`96b9a236`](https://github.com/worktile/plait/commit/96b9a236b52207766627bbca357b64957e9e4c37) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add GeometryThreshold constant
    fix text foreign object width less 0 error

*   [#547](https://github.com/worktile/plait/pull/547) [`369dcdf7`](https://github.com/worktile/plait/commit/369dcdf789f8f60cac144e483c761a5dc0006707) Thanks [@WBbug](https://github.com/WBbug)! - delete text when don't have text

-   [#540](https://github.com/worktile/plait/pull/540) [`67052db8`](https://github.com/worktile/plait/commit/67052db87e352fbf691ad2bc0904b22d3f2e1b86) Thanks [@WBbug](https://github.com/WBbug)! - set nearest point when close to center point

*   [#538](https://github.com/worktile/plait/pull/538) [`4103169e`](https://github.com/worktile/plait/commit/4103169e769bb833166d131386cd4fd0116490de) Thanks [@WBbug](https://github.com/WBbug)! - cancel active when resizing line and add active when end resizing

-   [#546](https://github.com/worktile/plait/pull/546) [`ce969afa`](https://github.com/worktile/plait/commit/ce969afabb146f3d0be01083e59c28f868d16a3c) Thanks [@WBbug](https://github.com/WBbug)! - add other geometry shape

*   [#548](https://github.com/worktile/plait/pull/548) [`b52dadc3`](https://github.com/worktile/plait/commit/b52dadc3ca405b343bd8f48d8cb2d95776df9f2e) Thanks [@WBbug](https://github.com/WBbug)! - add text mask

-   [#544](https://github.com/worktile/plait/pull/544) [`425d323b`](https://github.com/worktile/plait/commit/425d323ba02873f709cf5a41698bec197342485a) Thanks [@WBbug](https://github.com/WBbug)! - support add text on line

*   [#536](https://github.com/worktile/plait/pull/536) [`abf36572`](https://github.com/worktile/plait/commit/abf365723493220ae3c06461a93a38935272e1c7) Thanks [@WBbug](https://github.com/WBbug)! - support line bound geometry

-   [`6584bc3f`](https://github.com/worktile/plait/commit/6584bc3ffd5370c6409267ec2a2ab610809e9227) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - redraw line when bounded elements changed

*   [#537](https://github.com/worktile/plait/pull/537) [`28a379d9`](https://github.com/worktile/plait/commit/28a379d965550c11c32bd24ab09b71d9ed8eca3b) Thanks [@WBbug](https://github.com/WBbug)! - support change bound when resize

### Patch Changes

-   [`686d6973`](https://github.com/worktile/plait/commit/686d697307738441a6040fb7fe25eefd4da0f062) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add align function entry

## 0.1.0-next.1

### Minor Changes

-   [#532](https://github.com/worktile/plait/pull/532) [`a7dfd850`](https://github.com/worktile/plait/commit/a7dfd850732c43f99aaff4e336bcda16768b93c0) Thanks [@WBbug](https://github.com/WBbug)! - support keyDown edit text

*   [#531](https://github.com/worktile/plait/pull/531) [`6f41359c`](https://github.com/worktile/plait/commit/6f41359c5e20162e0ce92eb34f9e0b396905d0df) Thanks [@WBbug](https://github.com/WBbug)! - support create and select line

-   [`d8a77123`](https://github.com/worktile/plait/commit/d8a771232a4fc8539abc2408646b55834af2b00c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw line support resize

*   [`ba8e59c4`](https://github.com/worktile/plait/commit/ba8e59c4c6c7180ea3b9b7ec31a58075dd57f1ff) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw geometry support resize

-   [`39953c5f`](https://github.com/worktile/plait/commit/39953c5f8cac3f62b8418a9e46e33868c2b79794) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modify autoSize when resize plait text

*   [#534](https://github.com/worktile/plait/pull/534) [`ca2b06aa`](https://github.com/worktile/plait/commit/ca2b06aaad052f352c56f1b323f721d35fd2c854) Thanks [@WBbug](https://github.com/WBbug)! - support draw arrow

## 0.1.0-next.0

### Minor Changes

-   [#512](https://github.com/worktile/plait/pull/512) [`20bef551`](https://github.com/worktile/plait/commit/20bef551c247029b99008b7eb79be632c088a981) Thanks [@WBbug](https://github.com/WBbug)! - add mock data, able to draw rectangle

*   [#513](https://github.com/worktile/plait/pull/513) [`46f5c3d8`](https://github.com/worktile/plait/commit/46f5c3d8a421b5e93ac0738b7bc061fd004f3d13) Thanks [@WBbug](https://github.com/WBbug)! - change attribute name

-   [#515](https://github.com/worktile/plait/pull/515) [`636d00be`](https://github.com/worktile/plait/commit/636d00bef8c3342271e22727638687ec09480925) Thanks [@WBbug](https://github.com/WBbug)! - add textManage in geometry

*   [#527](https://github.com/worktile/plait/pull/527) [`d844d29b`](https://github.com/worktile/plait/commit/d844d29badb86579b09838d9a3f3782b17905656) Thanks [@WBbug](https://github.com/WBbug)! - add cursor style

-   [#528](https://github.com/worktile/plait/pull/528) [`d582724f`](https://github.com/worktile/plait/commit/d582724f80e0499360c80aa797e22012eebf783f) Thanks [@WBbug](https://github.com/WBbug)! - set selection when create

*   [#525](https://github.com/worktile/plait/pull/525) [`3acce6c4`](https://github.com/worktile/plait/commit/3acce6c49c8be1e5f2942704e7a0093866952e9c) Thanks [@WBbug](https://github.com/WBbug)! - support drag to create text and forbidden draw text

-   [#517](https://github.com/worktile/plait/pull/517) [`23d3e932`](https://github.com/worktile/plait/commit/23d3e932663428a3e3b9ca67eb6940e9026269e4) Thanks [@WBbug](https://github.com/WBbug)! - support drag to create text

*   [#521](https://github.com/worktile/plait/pull/521) [`ddb416f4`](https://github.com/worktile/plait/commit/ddb416f4ad33b53cbed7d6257b834c3b2108b688) Thanks [@WBbug](https://github.com/WBbug)! - support wrap line when has autoSize

-   [`35bd204d`](https://github.com/worktile/plait/commit/35bd204d14045988163b9de7f3ad6ff0dabeed4a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename utils to common
    rename drawer to generator
    geometry support moving and active state

*   [#523](https://github.com/worktile/plait/pull/523) [`4ee0c2fb`](https://github.com/worktile/plait/commit/4ee0c2fbd8938ad37945a3263e0ac1b02eb89aa0) Thanks [@WBbug](https://github.com/WBbug)! - support setTextSize

-   [#529](https://github.com/worktile/plait/pull/529) [`65e0167e`](https://github.com/worktile/plait/commit/65e0167e7e5247b5bca85a6ac14a325d4f9e680b) Thanks [@WBbug](https://github.com/WBbug)! - clear select after create

*   [#516](https://github.com/worktile/plait/pull/516) [`d878a467`](https://github.com/worktile/plait/commit/d878a467233b9f894a2fed562800eb6007cfbc3e) Thanks [@WBbug](https://github.com/WBbug)! - support create rectangle

-   [`42cdd3bd`](https://github.com/worktile/plait/commit/42cdd3bd692712c6a117b780a135fff863e4abed) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support draw-element copy and paste

*   [#526](https://github.com/worktile/plait/pull/526) [`9b2cc192`](https://github.com/worktile/plait/commit/9b2cc192c0dca93aedb51b489f6d11e98e1ba6d5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add common with resize and common active generator

-   [`06a3a57d`](https://github.com/worktile/plait/commit/06a3a57deac23520b9a0b535e27ca7aaf1f0ef8b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - `draw`: support draw elements delete
    `core`: invoke deleteFragment when use press delete or backspace

*   [#520](https://github.com/worktile/plait/pull/520) [`1ae7b8ac`](https://github.com/worktile/plait/commit/1ae7b8ac98e9bb3da0b97a768525ef1e3639842d) Thanks [@WBbug](https://github.com/WBbug)! - support geometry edit text
