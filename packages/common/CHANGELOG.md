# @plait/common

## 0.94.4

## 0.94.3

### Patch Changes

-   [#1179](https://github.com/worktile/plait/pull/1179) [`988e432392d68d3e5ad768863a845dd33ea7f033`](https://github.com/worktile/plait/commit/988e432392d68d3e5ad768863a845dd33ea7f033) Thanks [@Xwatson](https://github.com/Xwatson)! - Support inserting and deleting individual swimlane lanes with content shifting, incident line cleanup, group preservation, and element map sync before line updates.

## 0.94.2

### Patch Changes

-   [#1176](https://github.com/worktile/plait/pull/1176) [`a3a12dec50aefc36235d3a9fa065b083810fb775`](https://github.com/worktile/plait/commit/a3a12dec50aefc36235d3a9fa065b083810fb775) Thanks [@Xwatson](https://github.com/Xwatson)! - Optimize force-atlas graph visualization: improve node spacing and spatial-indexed anti-overlap layout, support node dragging with edge auto-pan, unify smooth viewport preview/commit animations for centering/zooming/fit/relayout, preserve coordinates and refresh affected edge geometry on incremental graph updates, add unified node click/double-click/hover interaction APIs, add active node wave animation, and fix `BoardTransforms.moveToCenter` offset.

## 0.94.1

## 0.94.0

## 0.93.4

## 0.93.3

### Patch Changes

-   [#1149](https://github.com/worktile/plait/pull/1149) [`dd9eefae77ab0b8fe0cb9dc89bf2c8665d6de5f1`](https://github.com/worktile/plait/commit/dd9eefae77ab0b8fe0cb9dc89bf2c8665d6de5f1) Thanks [@nightt5879](https://github.com/nightt5879)! - Support pasting SVG clipboard content as an image file.

## 0.93.2

## 0.93.1

## 0.93.0

## 0.92.3

## 0.92.2

## 0.92.1

## 0.92.0

### Minor Changes

-   [#1129](https://github.com/worktile/plait/pull/1129) [`76e419d4fda3d836fdb6177ceb12cc5b0d617e74`](https://github.com/worktile/plait/commit/76e419d4fda3d836fdb6177ceb12cc5b0d617e74) Thanks [@HandsomeButterball](https://github.com/HandsomeButterball)! - upgrade angular v20

## 0.92.0-next.2

## 0.92.0-next.1

## 0.92.0-next.0

### Minor Changes

-   [#1129](https://github.com/worktile/plait/pull/1129) [`76e419d4fda3d836fdb6177ceb12cc5b0d617e74`](https://github.com/worktile/plait/commit/76e419d4fda3d836fdb6177ceb12cc5b0d617e74) Thanks [@HandsomeButterball](https://github.com/HandsomeButterball)! - upgrade angular v20

## 0.91.0

## 0.90.1

## 0.90.0

## 0.89.2

### Patch Changes

-   [#1111](https://github.com/worktile/plait/pull/1111) [`88e0110d8fc75c29708008ba468df14fcd46dd63`](https://github.com/worktile/plait/commit/88e0110d8fc75c29708008ba468df14fcd46dd63) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct ActiveGeneratorOptions type and add active field

-   [#1113](https://github.com/worktile/plait/pull/1113) [`11ec882fb236155aa36438d84d61cbfb7736320a`](https://github.com/worktile/plait/commit/11ec882fb236155aa36438d84d61cbfb7736320a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - compatible interaction with touch device, select end when start text editing on touch device

## 0.89.1

### Patch Changes

-   [#1098](https://github.com/worktile/plait/pull/1098) [`0e4922e3e6b9f6834891873a17bf3f66aea65bb4`](https://github.com/worktile/plait/commit/0e4922e3e6b9f6834891873a17bf3f66aea65bb4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Remove touchstart event listener(prevented the default action to cause browser can not open keyboard in touch device)

    Prevent the default action in multiple plugins(with-moving, with-resize, with-selection) to support resizing/selection/moving on touch device

    Adding basic methods to viewport, such as isInVisibleViewport, scrollToVisibleWhenKeyboardOpening, support editing element scroll to visible when keyboard opening on touch device

## 0.89.0

### Patch Changes

-   [#1102](https://github.com/worktile/plait/pull/1102) [`369d3ba1c50ca9a991b2c16f0a6a54f20f5077bf`](https://github.com/worktile/plait/commit/369d3ba1c50ca9a991b2c16f0a6a54f20f5077bf) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix the text height on font size is 18px

## 0.88.1

## 0.88.0

### Patch Changes

-   [#1100](https://github.com/worktile/plait/pull/1100) [`a99fb37b729ec107b0ac4100dba7e86f96605a68`](https://github.com/worktile/plait/commit/a99fb37b729ec107b0ac4100dba7e86f96605a68) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - calculate text width word by word

## 0.87.0

### Minor Changes

-   [#1090](https://github.com/worktile/plait/pull/1090) [`4445e9bd8db64edb91eb1e86e028cd1a213df34b`](https://github.com/worktile/plait/commit/4445e9bd8db64edb91eb1e86e028cd1a213df34b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modify ROTATE_HANDLE_DISTANCE_TO_ELEMENT

## 0.87.0-next.1

### Minor Changes

-   [#1090](https://github.com/worktile/plait/pull/1090) [`4445e9bd8db64edb91eb1e86e028cd1a213df34b`](https://github.com/worktile/plait/commit/4445e9bd8db64edb91eb1e86e028cd1a213df34b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modify ROTATE_HANDLE_DISTANCE_TO_ELEMENT

## 0.87.0-next.0

## 0.86.1

### Patch Changes

-   [#1084](https://github.com/worktile/plait/pull/1084) [`2821f046fbe0450f250ec3a77a7ccee7329c3608`](https://github.com/worktile/plait/commit/2821f046fbe0450f250ec3a77a7ccee7329c3608) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Remove rxjs independency from plait/common、plait/core

    Redraw group's boundary in onChange, which was handled by onStable mechanism (use rxjs). Since it need be handle after all others elements be handled.

## 0.86.0

## 0.85.0

## 0.84.0

### Minor Changes

-   [#1077](https://github.com/worktile/plait/pull/1077) [`f3bc1daeb5f077fd47ca1fca9eff9e1d860659c7`](https://github.com/worktile/plait/commit/f3bc1daeb5f077fd47ca1fca9eff9e1d860659c7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - fix topic text can not show completely in different machines

    1. add getElementSize to remeasure the width and height for text element and cache to `ELEMENT_TO_SIZE_MAP`.
    2. apply getElementSize to get the width and height for mind node topic text.
    3. handling the effect of mind node functions, such as editing topic, resizing mind node width and so on.

## 0.83.1

## 0.83.0

### Minor Changes

-   [#1073](https://github.com/worktile/plait/pull/1073) [`34f5a6b32955248d97d52fda5516cafb5090efc5`](https://github.com/worktile/plait/commit/34f5a6b32955248d97d52fda5516cafb5090efc5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract point-placement to common package
    optimize flowchart's hover to preview and click to commit function

### Patch Changes

-   [#1071](https://github.com/worktile/plait/pull/1071) [`875a7c43c86c5d51f2ece088e7f73887b3073960`](https://github.com/worktile/plait/commit/875a7c43c86c5d51f2ece088e7f73887b3073960) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - assign type as paragraph for text content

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

## 0.81.0

## 0.80.0

## 0.79.1

## 0.79.0

## 0.78.2

## 0.78.1

## 0.78.0

### Minor Changes

-   [#1052](https://github.com/worktile/plait/pull/1052) [`688cf253feea7902690af40ded129bd83a4469a7`](https://github.com/worktile/plait/commit/688cf253feea7902690af40ded129bd83a4469a7) Thanks [@minlovehua](https://github.com/minlovehua)! - bump angular into v19.x

## 0.78.0-next.0

### Minor Changes

-   [`af24487d0cb31303c8600aae655f5825e4c9e918`](https://github.com/worktile/plait/commit/af24487d0cb31303c8600aae655f5825e4c9e918) Thanks [@minlovehua](https://github.com/minlovehua)! - bump angular into v19.x

## 0.77.3

## 0.77.2

### Patch Changes

-   [#1043](https://github.com/worktile/plait/pull/1043) [`83535189077f2d1ac7454674a1da8ede0fadb547`](https://github.com/worktile/plait/commit/83535189077f2d1ac7454674a1da8ede0fadb547) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - apply font family fallback solution to resolve text width calculation issue in windows #1042

## 0.77.1

## 0.77.0

## 0.76.0

### Patch Changes

-   [#1030](https://github.com/worktile/plait/pull/1030) [`d975ac2170f604f150543d2c121f40b790f6ec2c`](https://github.com/worktile/plait/commit/d975ac2170f604f150543d2c121f40b790f6ec2c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - handle text measurement issue for windows device

## 0.75.0

### Patch Changes

-   [#1011](https://github.com/worktile/plait/pull/1011) [`9aee49584fa546cc990c02e929c59c1b3c017928`](https://github.com/worktile/plait/commit/9aee49584fa546cc990c02e929c59c1b3c017928) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename canResize to hasResizeHandle and add hasMoreThanOnePoint condition

## 0.75.0-next.9

### Patch Changes

-   [#1011](https://github.com/worktile/plait/pull/1011) [`9aee49584fa546cc990c02e929c59c1b3c017928`](https://github.com/worktile/plait/commit/9aee49584fa546cc990c02e929c59c1b3c017928) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename canResize to hasResizeHandle and add hasMoreThanOnePoint condition

## 0.75.0-next.8

## 0.75.0-next.7

## 0.75.0-next.6

## 0.75.0-next.5

## 0.75.0-next.4

## 0.75.0-next.3

## 0.75.0-next.2

## 0.75.0-next.1

## 0.75.0-next.0

## 0.74.0

## 0.73.0

## 0.72.0

### Minor Changes

-   [#979](https://github.com/worktile/plait/pull/979) [`9933b62e9`](https://github.com/worktile/plait/commit/9933b62e97c59be59ba06ed5dcb204deda2474f4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract buildClipboardData and insertClipboardData to common and support scalable fun

    rewrite buildClipboardData and insertClipboardData by basic method

    fix copy arrow-line error

*   [#976](https://github.com/worktile/plait/pull/976) [`3b9b60114`](https://github.com/worktile/plait/commit/3b9b601149e4167b427d6a4592333e9045c5f271) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - - Manage textManages based on Ref, remove textManages related logic from CommonElementFlavour

    -   Added TODO: Is it possible to position TextManager completely based on position to unify line and multi-text geometry?

    When an element has multiple texts, TextManage cannot be obtained simply through position, so the corresponding relationship between keyword key and TextManage is saved here through Map alone.

    1. The key of a single text element is the id of the element
    2. The key of the table element is the id of the cell
    3. For elements that conform to isMultipleTextGeometry, the key is the element id + text.id (usually not the id but the constant of the text position)
    4. arrow-line and vector-line text do not depend on text.generator, TextManage can be found directly based on text

    -   基于 Ref 管理 textManages，将 textManages 相关逻辑从 CommonElementFlavour 移除

    -   增加 TODO: 是否可以完全基于位置定位 TextManager，实现 line 和 多文本 geometry 统一

    一个元素有多个文本时，单纯通过位置无法获取 TextManage，因此这里单独通过 Map 保存关键字 key 和 TextManage 的对应关系

    1. 单文本元素 key 就是元素的 id
    2. 表格元素 key 是单元格的 id
    3. 符合 isMultipleTextGeometry 的元素，key 是元素 id + text.id （通常不是 id 而是文本位置的常量）
    4. arrow-line 和 vector-line 文本不依赖于 text.generator，基于 text 可以直接找到 TextManage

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

## 0.67.1

## 0.67.0

## 0.66.1

### Patch Changes

-   [`875feb44e`](https://github.com/worktile/plait/commit/875feb44e97feffacdc78a0ccd46148c64aae43b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - using ceilToDecimal to set text width to avoid breaking line(like `j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j'j`)

## 0.66.0

### Minor Changes

-   [`eb23e9a34`](https://github.com/worktile/plait/commit/eb23e9a34add6d624e28f1cf92bcbbb0cf20d18e) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add throttleRAF for pointerMove hook in with-group to reduce the getHitElementsBySelection's invoking times

## 0.65.2

## 0.65.1

## 0.65.0

## 0.65.0-next.0

## 0.64.9

## 0.64.8

### Patch Changes

-   [`2c49d77f9`](https://github.com/worktile/plait/commit/2c49d77f910006b8b7aa763115b5707edfdbd8bc) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - invoking updateForeignObject will trigger auto scroll (browser default behavior) which cause board unexceptional scrolling

    so need remove updateForeignObject and invoke immediately onChange to avoid coming up shaking in drawnix

    prevent board children being covered when board is in FLUSHING

## 0.64.7

## 0.64.6

### Patch Changes

-   [`423d5b7a5`](https://github.com/worktile/plait/commit/423d5b7a56eabca488f4a2d6153edad12524b26a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - allow undo once insert_node when first enter mind node editing

## 0.64.5

### Patch Changes

-   [`a457641ef`](https://github.com/worktile/plait/commit/a457641efb30eedb79d0a20b09198dcddfd3ce4a) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - immediately update foreignObject's width and height when text changed

*   [`fe711d3e0`](https://github.com/worktile/plait/commit/fe711d3e037dd72fb5d23ad02fb4c809cc8a1de1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct height, textHeight, width when zoom is not 100% for operations: resize, remove image, add image and so on

## 0.64.4

## 0.64.3

## 0.64.2

## 0.64.1

## 0.64.0

## 0.63.0

### Patch Changes

-   [`e56c9cb9e`](https://github.com/worktile/plait/commit/e56c9cb9e440ff3beb84d58ff2531e85a4fb5d85) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - invoking onChange asap to avoid blinking on typing chinese(onComposition)

## 0.62.0

### Minor Changes

-   [#914](https://github.com/worktile/plait/pull/914) [`92436588f`](https://github.com/worktile/plait/commit/92436588fa95557474c8ebc0c282330376622fb4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Framework agnostic refactoring:

    1. Reimplement text-manage in `@plait/common`, and remove the dependency on front-end frameworks such as Angular/React by providing an overridable method renderText

    2. Provide an overridable method renderImage in `@plait/common`

    3. Implement the `measureElement` method based on `canvas`, calculate the width and height of the text in Plait through the `measureText` API of `canvas`, and change all places that originally called `getTextSize` or `measureDivSize` to call `measureElement`

    4. Move the part of `@plait/core` that depends on Angular to `@plait/angular-board`

    ***

    Framework agnostic 改造:

    1. 在 `@plait/common` 中重新实现 text-manage，通过提供可重写方法 renderText 解除和 Angular/React 等前端框架的强依赖
    2. 在 `@plait/common` 中提供可重写方法 renderImage
    3. 基于 `canvas` 实现 `measureElement` 方法，通过 `canvas` 的 `measureText` API 计算 Plait 中文本的宽和高，将原本调用 `getTextSize` 或者 `measureDivSize` 的地方全部改为调用 `measureElement`
    4. 将 `@plait/core` 中依赖 Angular 的部分移入 `@plait/angular-board`

*   [`bdfbe315a`](https://github.com/worktile/plait/commit/bdfbe315a48f1b41655f1da89e887dfae2595148) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove the some logic in ImageBaseComponent and MindEmojiBaseComponent to try remove base class

-   [#922](https://github.com/worktile/plait/pull/922) [`0e1ddecc4`](https://github.com/worktile/plait/commit/0e1ddecc45b76f4093944d340bfe5670a80e2b1b) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - refactor getHitElementByPoint return value

    add getHitElement to board, the hit element is determined by the plugin

### Patch Changes

-   [#935](https://github.com/worktile/plait/pull/935) [`716e8f23f`](https://github.com/worktile/plait/commit/716e8f23fbfd6394b917b1e35ff3cb34d4d848dc) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - handle enter event when editing text

*   [`aa8ce9692`](https://github.com/worktile/plait/commit/aa8ce9692508bcf34d9d233f83086af5a8088006) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove 'plait-image-container' from image-base.component

    remove the dependency of className('plait-image-container') from @plait/core

-   [#945](https://github.com/worktile/plait/pull/945) [`46dec5346`](https://github.com/worktile/plait/commit/46dec53469b8b52636e8a9795ea1b6101df09c9f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Add debounce to avoid trigger more times(from onChange and onComposition) onChange when user is typing chinese(Be going to attract board children are overwritten when fired more times onChange(eg: board is embed in editor))

*   [`7625c6cb2`](https://github.com/worktile/plait/commit/7625c6cb228fa66a408b00997a7b81d5fd9d8d6d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update peerDependencies

## 0.62.0-next.10

## 0.62.0-next.9

### Patch Changes

-   [`7625c6cb2`](https://github.com/worktile/plait/commit/7625c6cb228fa66a408b00997a7b81d5fd9d8d6d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update peerDependencies

## 0.62.0-next.8

### Patch Changes

-   [#935](https://github.com/worktile/plait/pull/935) [`716e8f23f`](https://github.com/worktile/plait/commit/716e8f23fbfd6394b917b1e35ff3cb34d4d848dc) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - handle enter event when editing text

*   [#945](https://github.com/worktile/plait/pull/945) [`46dec5346`](https://github.com/worktile/plait/commit/46dec53469b8b52636e8a9795ea1b6101df09c9f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Add debounce to avoid trigger more times(from onChange and onComposition) onChange when user is typing chinese(Be going to attract board children are overwritten when fired more times onChange(eg: board is embed in editor))

## 0.62.0-next.7

### Minor Changes

-   [#922](https://github.com/worktile/plait/pull/922) [`0e1ddecc4`](https://github.com/worktile/plait/commit/0e1ddecc45b76f4093944d340bfe5670a80e2b1b) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - refactor getHitElementByPoint return value

    add getHitElement to board, the hit element is determined by the plugin

## 0.62.0-next.6

## 0.62.0-next.5

### Minor Changes

-   [`bdfbe315a`](https://github.com/worktile/plait/commit/bdfbe315a48f1b41655f1da89e887dfae2595148) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove the some logic in ImageBaseComponent and MindEmojiBaseComponent to try remove base class

## 0.62.0-next.4

### Patch Changes

-   [`aa8ce9692`](https://github.com/worktile/plait/commit/aa8ce9692508bcf34d9d233f83086af5a8088006) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove 'plait-image-container' from image-base.component

    remove the dependency of className('plait-image-container') from @plait/core

## 0.62.0-next.3

## 0.62.0-next.2

## 0.62.0-next.1

## 0.62.0-next.0

### Minor Changes

-   [#914](https://github.com/worktile/plait/pull/914) [`92436588`](https://github.com/worktile/plait/commit/92436588fa95557474c8ebc0c282330376622fb4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Framework agnostic refactoring:

    1. Reimplement text-manage in `@plait/common`, and remove the dependency on front-end frameworks such as Angular/React by providing an overridable method renderText

    2. Provide an overridable method renderImage in `@plait/common`

    3. Implement the `measureElement` method based on `canvas`, calculate the width and height of the text in Plait through the `measureText` API of `canvas`, and change all places that originally called `getTextSize` or `measureDivSize` to call `measureElement`

    4. Move the part of `@plait/core` that depends on Angular to `@plait/angular-board`

    ***

    Framework agnostic 改造:

    1. 在 `@plait/common` 中重新实现 text-manage，通过提供可重写方法 renderText 解除和 Angular/React 等前端框架的强依赖
    2. 在 `@plait/common` 中提供可重写方法 renderImage
    3. 基于 `canvas` 实现 `measureElement` 方法，通过 `canvas` 的 `measureText` API 计算 Plait 中文本的宽和高，将原本调用 `getTextSize` 或者 `measureDivSize` 的地方全部改为调用 `measureElement`
    4. 将 `@plait/core` 中依赖 Angular 的部分移入 `@plait/angular-board`

## 0.61.0

## 0.60.0

### Patch Changes

-   [#902](https://github.com/worktile/plait/pull/902) [`22d2431ff`](https://github.com/worktile/plait/commit/22d2431fff54a84177c815c61c8bbe5bb28ae123) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - set user-select to text paragraph instead of event.preventDefault

## 0.59.0

### Minor Changes

-   [#891](https://github.com/worktile/plait/pull/891) [`e9a7f04c8`](https://github.com/worktile/plait/commit/e9a7f04c8538f32a70dd3743406fff1edf02b4c4) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support set partial text property for multiple text nodes

    support get text property from multiple text nodes

## 0.58.0

### Minor Changes

-   [#886](https://github.com/worktile/plait/pull/886) [`ce5ee718`](https://github.com/worktile/plait/commit/ce5ee7185132c4e90d237756902b88f4198eb370) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support table and cell resize

### Patch Changes

-   [#890](https://github.com/worktile/plait/pull/890) [`2070382b`](https://github.com/worktile/plait/commit/2070382b979c57d368808ee4c2e8f966e7f2d784) Thanks [@cmm-va](https://github.com/cmm-va)! - add export

## 0.57.0

## 0.56.2

### Patch Changes

-   [#868](https://github.com/worktile/plait/pull/868) [`bf12a3c55`](https://github.com/worktile/plait/commit/bf12a3c55a62a70afc49b1a724541e44e3bd6f58) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add findFirstTextEditor to get first text editor correctly

    fix error when first element has no text

## 0.56.1

## 0.56.0

### Minor Changes

-   [#851](https://github.com/worktile/plait/pull/851) [`f854a648`](https://github.com/worktile/plait/commit/f854a648867742a1e6dab7d6387e96601e8baa11) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support alt key duplicate

*   [#845](https://github.com/worktile/plait/pull/845) [`d873bc39`](https://github.com/worktile/plait/commit/d873bc391dbfc9cc56a912a986f81399a7182b9b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - try to remove ELEMENT_TO_COMPONENT and getComponent

    add NODE_TO_CONTAINER_G、NODE_TO_G to store element and g's connection

    add ELEMENT_TO_REF to store element and other element-instance's connection

    remove the code that invoke getComponent in core、common、mind、draw

### Patch Changes

-   [#844](https://github.com/worktile/plait/pull/844) [`ce31af08`](https://github.com/worktile/plait/commit/ce31af089a6dd145f470bfb58aad6ebad4c55401) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - prevent draw group rectangleG when pointer type is not selection or resizing

## 0.55.1

### Patch Changes

-   [#838](https://github.com/worktile/plait/pull/838) [`3ff6179c`](https://github.com/worktile/plait/commit/3ff6179cf55ae50b37bf3ba2d0466cc68ea3ae4f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add onStable observable stream to emit callback after new children have rendered completely

    render group state by onStable status to resolve group throw exception when group element is in front of contained elements

## 0.55.0

### Minor Changes

-   [#817](https://github.com/worktile/plait/pull/817) [`d30361f5`](https://github.com/worktile/plait/commit/d30361f58158474d526c1d91975dec0ddd9bef9f) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support transform z index

*   [#823](https://github.com/worktile/plait/pull/823) [`1159be17`](https://github.com/worktile/plait/commit/1159be17cd3acd0511e20625075afff52a24de45) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support moveToTop and moveToBottom

-   [#828](https://github.com/worktile/plait/pull/828) [`2b083781`](https://github.com/worktile/plait/commit/2b083781c5264c0d30f81f43346ce73de77d06d5) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - rename setFragment to buildFragment

    remove DataTransfer param of setFragment and insertFragment

    support duplicate elements

### Patch Changes

-   [#825](https://github.com/worktile/plait/pull/825) [`051ab14e`](https://github.com/worktile/plait/commit/051ab14ef87b8d73ec97ba4bda73a560417083f6) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support z index hotkey

*   [#822](https://github.com/worktile/plait/pull/822) [`9eff29fc`](https://github.com/worktile/plait/commit/9eff29fc07f5fa4a723518f2311c54140341d886) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix the issue of inconsistent element order when pasting

-   [#824](https://github.com/worktile/plait/pull/824) [`ba48c19f`](https://github.com/worktile/plait/commit/ba48c19f42ff7ccc32b191b0ccddb800d1491f06) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - ensuring consistent hierarchy of all selected elements when add group

*   [#826](https://github.com/worktile/plait/pull/826) [`b8f49aa8`](https://github.com/worktile/plait/commit/b8f49aa8801a2a4835eb145cb14a1903df9fcc78) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix getTargetIndex error

-   [#814](https://github.com/worktile/plait/pull/814) [`13614e23`](https://github.com/worktile/plait/commit/13614e23879ae3c6aa3715e93211d19fe270ddba) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - get selectedGroups from board.children when remove

## 0.54.0

### Minor Changes

-   [`9b25c6d6`](https://github.com/worktile/plait/commit/9b25c6d6cbebbb172540df5f1faeb7f499963557) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support assign the origin data when invoke getRelatedFragment

### Patch Changes

-   [#807](https://github.com/worktile/plait/pull/807) [`7b6c2cb4`](https://github.com/worktile/plait/commit/7b6c2cb4d0a1c1868bf9c6bd559775a20a73cbaa) Thanks [@MissLixf](https://github.com/MissLixf)! - fix(common): set angle for group hover rectangle and selected rectangle

*   [`ad997d91`](https://github.com/worktile/plait/commit/ad997d9155fd94ad39bf594d47158253b2c4e4b4) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use getCornerPointsByPoints to get correct corners and add fail data and unit test case

-   [#796](https://github.com/worktile/plait/pull/796) [`b218fadb`](https://github.com/worktile/plait/commit/b218fadbf4663663e16053a867236e33315cfc74) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add test for withGroup plugin

## 0.53.0

### Minor Changes

-   [#781](https://github.com/worktile/plait/pull/781) [`88140782`](https://github.com/worktile/plait/commit/881407821ab449553b438d33e2db216121414ba7) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add canAddToGroup for board
    support mindmap group

*   [#775](https://github.com/worktile/plait/pull/775) [`63fa2b8b`](https://github.com/worktile/plait/commit/63fa2b8bf40f5ad4c9f888145d7ce9e511b76bd8) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support group copy and paste

-   [#783](https://github.com/worktile/plait/pull/783) [`09b2f382`](https://github.com/worktile/plait/commit/09b2f382723d21bcb1e1f7ea4b11833355d66716) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - export GroupTransforms and support group hotkey

*   [#779](https://github.com/worktile/plait/pull/779) [`18b05a82`](https://github.com/worktile/plait/commit/18b05a8287ba7c5befc6e30fed9208c33ed1688f) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - remove group with only one element

### Patch Changes

-   [#794](https://github.com/worktile/plait/pull/794) [`ae0365a0`](https://github.com/worktile/plait/commit/ae0365a09d43f207ea5ebb645d67ab90afafce67) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support group align and distribute

*   [#784](https://github.com/worktile/plait/pull/784) [`ac620059`](https://github.com/worktile/plait/commit/ac620059e81d21885c34f8427d32eb47531c971b) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - insert group at the end

-   [#793](https://github.com/worktile/plait/pull/793) [`a1df7e51`](https://github.com/worktile/plait/commit/a1df7e518080593a08deb339f3aea6b5a6abfe0f) Thanks [@MissLixf](https://github.com/MissLixf)! - fix(common): fix image with angle drag error

*   [#786](https://github.com/worktile/plait/pull/786) [`3bfc967f`](https://github.com/worktile/plait/commit/3bfc967fdc3453753bad2086cea7beedbecaafc0) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - fix remove group error

## 0.51.4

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

## 0.51.2

## 0.51.1

## 0.51.0

### Minor Changes

-   [`72927957`](https://github.com/worktile/plait/commit/729279576c78e16d4016613dba7c58a47c93ed33) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add `getCrossingPointsBetweenPointAndSegment` method in math
    add utils for vector: `getPointByUnitVectorAndDirectionComponent`, `getUnitVectorByPointAndPoint`
    Use the `getCrossingPointsBetweenPointAndSegment` method to get the associated points (intersection points of the axis and the line segment) that can get points and line segments. It can be used differently from `getNearestPointBetweenPointAndSegment`.

*   [#742](https://github.com/worktile/plait/pull/742) [`1c3cfa4d`](https://github.com/worktile/plait/commit/1c3cfa4d35c9d7b1d1c2c553546a81337e89bdfc) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - throttleRAF support set key and board to avoid the effect of multiple scene call

-   [#714](https://github.com/worktile/plait/pull/714) [`541bd50d`](https://github.com/worktile/plait/commit/541bd50dc64477d526ca959635b2ff3ad7494f70) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - elbow-line supports dragging to adjust the inflection point
    extract getSourceAndTargetOuterRectangle to common
    extract isSourceAndTargetIntersect to common
    add isHorizontalSegment to core
    add isVerticalSegment to core
    add isPointsOnSameLine to core
    refactor getElbowPoints when points.length > 2

*   [#709](https://github.com/worktile/plait/pull/709) [`469acbd1`](https://github.com/worktile/plait/commit/469acbd1fc945b1b68497f85d112feecba29d743) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support resize entire draw elements

### Patch Changes

-   [#744](https://github.com/worktile/plait/pull/744) [`712ccb12`](https://github.com/worktile/plait/commit/712ccb12a6113c5b59eb48b022732824ff529044) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - optimize the code for drawing equal lines
    add getDirectionFactorByDirectionComponent

*   [#737](https://github.com/worktile/plait/pull/737) [`91d1685c`](https://github.com/worktile/plait/commit/91d1685c62c4ac4b7717da315e3a32a0838f1174) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - isHorizontalSegment renamed to isOverHorizontal
    isVerticalSegment renamed to isOverVertical
    isPointsOnSameLine renamed to isAlign
    move the three method to Point instance
    move getRectangleByPoints to RectangleClient instance

-   [#719](https://github.com/worktile/plait/pull/719) [`fb5688e9`](https://github.com/worktile/plait/commit/fb5688e927d2ed73b50aa3b5dd52a173d447b0f7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename removeIntermediatePointsInSegment to simplifyOrthogonalPoints and fix it's issue

*   [`de835ae1`](https://github.com/worktile/plait/commit/de835ae19e9bc26fc6d53cb1ff486b0433c3f0e7) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add correctly isShift state in common with resize

-   [`66219f5a`](https://github.com/worktile/plait/commit/66219f5a2c98c10da76aeb9e13cf781c90e49288) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Solve the precision issue of floating point number operations
    Extract getCornerPointsByPoints to obtain corner points (avoid obtaining corner point via floating point operations)

*   [#723](https://github.com/worktile/plait/pull/723) [`e78b3bed`](https://github.com/worktile/plait/commit/e78b3bedeee8f1d33483595c2bbb3375369dba80) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - merge same points after line resize

-   [`5a8ba4dd`](https://github.com/worktile/plait/commit/5a8ba4dd1889547d2b9f46a4668a2569aa89dee5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use simplified orthogonal points to get turn count and remove getCornerCount

*   [`6ebef0fd`](https://github.com/worktile/plait/commit/6ebef0fdc46af7f995f7d52fefa0ada7930ec991) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - Correct the abnormal problem of orthogonal data points and ensure that the connection between two points of the orthogonal line must be a horizontal or vertical line segment

-   [`6fc12925`](https://github.com/worktile/plait/commit/6fc129250950de940a73687d4cdeda8d2b88a940) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename isPointOnLineSegment to isPointOnSegment and move to math file
    rename xAxis/yAxis to centerX/centerY
    rename getEdgeOnPolygonByPoint to getPolygonEdgeByConnectionPoint

## 0.50.1

### Patch Changes

-   [#702](https://github.com/worktile/plait/pull/702) [`aff5f597`](https://github.com/worktile/plait/commit/aff5f597156f562962bf42557256ef295d2328e3) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - compat firefox contextmenu copy and fix mind image copy

## 0.50.0

### Patch Changes

-   [#701](https://github.com/worktile/plait/pull/701) [`18790e12`](https://github.com/worktile/plait/commit/18790e1272dffe80366927c19d334837ebc34b51) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - add getElementsText

*   [`8178ea40`](https://github.com/worktile/plait/commit/8178ea409a23b27021b28aa9284c942ffe3c65c5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct alignHorizontalCenter and alignVerticalCenter logic

## 0.49.0

### Minor Changes

-   [`d0834d52`](https://github.com/worktile/plait/commit/d0834d5212fcf9c7228b88718f0695721f18d3ef) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - setFontSize support argument defaultFontSize as number and method

*   [`8250c28a`](https://github.com/worktile/plait/commit/8250c28a0580eb06a7a1a297871df263869167fa) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - extract to-point to handle coordinate transform

-   [#696](https://github.com/worktile/plait/pull/696) [`f874b7ec`](https://github.com/worktile/plait/commit/f874b7ecdbca3a21a8467bcfd5e1a7761fb28d08) Thanks [@WBbug](https://github.com/WBbug)! - support distribute

*   [`bfacadde`](https://github.com/worktile/plait/commit/bfacaddefa2b8602741989bd8022538ded67890c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add setLineShape, modify setLineMark to support set multiple line marks

### Patch Changes

-   [#697](https://github.com/worktile/plait/pull/697) [`1651e7e5`](https://github.com/worktile/plait/commit/1651e7e58e4801e3e05d81f0649d8f5969daaf85) Thanks [@Maple13](https://github.com/Maple13)! - setTextAlign deletes useless parameters

## 0.48.0

### Minor Changes

-   [#695](https://github.com/worktile/plait/pull/695) [`cb3d1320`](https://github.com/worktile/plait/commit/cb3d132042768739e1ed30a4bef4ac962877778f) Thanks [@WBbug](https://github.com/WBbug)! - support shape align

## 0.47.0

### Minor Changes

-   [`85562abc`](https://github.com/worktile/plait/commit/85562abc2af58991c1ce50a2e140a4f72ef02942) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - skip 0.46.0

## 0.46.0

### Minor Changes

-   [`4cb6e2d8`](https://github.com/worktile/plait/commit/4cb6e2d8358f9f4a671b897289c11b4286b1b0fe) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct with-resize plugin distance error
    use keyDown record isShift

### Patch Changes

-   [`7aee1f95`](https://github.com/worktile/plait/commit/7aee1f9598199840d00aaac3d96b20d2ac5fb192) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support prepend option in GeneratorOptions, and set prepend to true in node shape generator

## 0.45.0

### Minor Changes

-   [`1f7f90a5`](https://github.com/worktile/plait/commit/1f7f90a52eb5f9a2bf550b10f1af3a2efee2ec76) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getFirstTextManage and getFirstTextEditor, remove get textManage and getEditor in mind element and geometry element

*   [#691](https://github.com/worktile/plait/pull/691) [`6f7d869c`](https://github.com/worktile/plait/commit/6f7d869c8e5343825c20547a0f90f2bfa6b1e236) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move set_selection to pointerUp

## 0.44.0

### Minor Changes

-   [`81549415`](https://github.com/worktile/plait/commit/81549415f5239f80fdfe4a9bf321b364cb9dc536) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getTextMarksByElement in common

## 0.43.0

## 0.42.0

## 0.41.0

## 0.40.0

### Minor Changes

-   [`025bd41b`](https://github.com/worktile/plait/commit/025bd41b8ef3656fb1ff19f008cf01760914294b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - refactor mind node resize, use basic with resize in common

*   [`e90c5c21`](https://github.com/worktile/plait/commit/e90c5c2192807eae2b6d6d7c230bc4e979d4c863) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct getGapCenter method logic, add note for a-star
    improve line route demo and

## 0.39.0

### Minor Changes

-   [`825dd399`](https://github.com/worktile/plait/commit/825dd39910458fba99298ca6c3df8fa74ff45762) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support shift select element

*   [#673](https://github.com/worktile/plait/pull/673) [`2fa35217`](https://github.com/worktile/plait/commit/2fa352177f64844041654b4f47a21bfb2d445ee2) Thanks [@WBbug](https://github.com/WBbug)! - support match

## 0.38.0

## 0.37.0

### Minor Changes

-   [#666](https://github.com/worktile/plait/pull/666) [`74e1b85a`](https://github.com/worktile/plait/commit/74e1b85a91ba4edce8218e34b89ad03e58f4227d) Thanks [@WBbug](https://github.com/WBbug)! - get common transform

## 0.36.0

### Minor Changes

-   [#663](https://github.com/worktile/plait/pull/663) [`5db82bd0`](https://github.com/worktile/plait/commit/5db82bd0c196b3311d742a2ffb9c92800468f359) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move cursor class enum to core
    improve line auto complete reaction

*   [`3f6816ff`](https://github.com/worktile/plait/commit/3f6816ff5540a69a9b4e5c6ac8589b108d3656b5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - should prevent pointerDown when resizeDetectResult exist

-   [#661](https://github.com/worktile/plait/pull/661) [`c68584c7`](https://github.com/worktile/plait/commit/c68584c7e5f18f1a98f50485c1c8eb06d941923b) Thanks [@WBbug](https://github.com/WBbug)! - change reduceRouteMargin

## 0.35.0

## 0.34.0

### Minor Changes

-   [#648](https://github.com/worktile/plait/pull/648) [`baeca78f`](https://github.com/worktile/plait/commit/baeca78fc922fab56ff91b0a50ec0d7e2f96f484) Thanks [@WBbug](https://github.com/WBbug)! - add memorize

*   [#650](https://github.com/worktile/plait/pull/650) [`930a284a`](https://github.com/worktile/plait/commit/930a284a598748a5f41f21f690fd6d82600c0079) Thanks [@WBbug](https://github.com/WBbug)! - add transform

### Patch Changes

-   [`941a7d00`](https://github.com/worktile/plait/commit/941a7d00f8a3ab7e1ae0bc855048e6cd764b2ee1) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct general can resize condition

## 0.33.0

### Minor Changes

-   [#636](https://github.com/worktile/plait/pull/636) [`6c2a693b`](https://github.com/worktile/plait/commit/6c2a693b75c6637067e624f1386bb1da43d219c2) Thanks [@WBbug](https://github.com/WBbug)! - support auto complete

*   [`385eebb2`](https://github.com/worktile/plait/commit/385eebb2601f718dcf9c4d3806c3d3ad34384a13) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update generator function name

-   [`a4864124`](https://github.com/worktile/plait/commit/a4864124d47e7b3f8811f4ec7b26e2f3f331e216) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - rename drawer to generator

### Patch Changes

-   [`fff12077`](https://github.com/worktile/plait/commit/fff120778974307456176ed2f6e72c85fa7aaedb) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modified setProperty position and function's arguments

## 0.32.0

### Minor Changes

-   [#634](https://github.com/worktile/plait/pull/634) [`c096f853`](https://github.com/worktile/plait/commit/c096f8538a72eb7daab8821c7784f4de3d9f7e9d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - prevent text from being selected when user pressed shift and pointer down

*   [#634](https://github.com/worktile/plait/pull/634) [`8bf33508`](https://github.com/worktile/plait/commit/8bf33508a704e26c37436c453f14882aa5112953) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - remove selected element if include

-   [#634](https://github.com/worktile/plait/pull/634) [`3d9ae405`](https://github.com/worktile/plait/commit/3d9ae4057a3d0bfb617a23ea302c50b3cbe42c3f) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add user-select: node in firefox browser

*   [#628](https://github.com/worktile/plait/pull/628) [`d41b1341`](https://github.com/worktile/plait/commit/d41b134155ddefeb82570c7202847423d733095d) Thanks [@WBbug](https://github.com/WBbug)! - optimize line when stroke wider

### Patch Changes

-   [#632](https://github.com/worktile/plait/pull/632) [`4acfa3a0`](https://github.com/worktile/plait/commit/4acfa3a054893e939baaf08155506c1dca5a163a) Thanks [@WBbug](https://github.com/WBbug)! - fix get wrong corner count

*   [#629](https://github.com/worktile/plait/pull/629) [`3a855a03`](https://github.com/worktile/plait/commit/3a855a03a63d6b53381244bcdd0565692027c6d8) Thanks [@WBbug](https://github.com/WBbug)! - set default value when result is NaN

## 0.31.0

### Minor Changes

-   [#627](https://github.com/worktile/plait/pull/627) [`dfb55270`](https://github.com/worktile/plait/commit/dfb552706df93ba6797004c4746fb1aff3e45924) Thanks [@WBbug](https://github.com/WBbug)! - support resize by moving border

*   [`a929b1e5`](https://github.com/worktile/plait/commit/a929b1e577c25811e33e77587c583c1773e18916) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - correct image hit logic and handle fill equals transparent issue

## 0.30.0

### Minor Changes

-   [#625](https://github.com/worktile/plait/pull/625) [`1bd7f3fd`](https://github.com/worktile/plait/commit/1bd7f3fdc63cf0a036af378f7d1b60adf3bf4673) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - optimize performance

*   [`882c5e1e`](https://github.com/worktile/plait/commit/882c5e1e247d5411c9f8f7527acad910301a479b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - move cached element of focused image to common
    add override function isImageBindingAllowed

-   [#620](https://github.com/worktile/plait/pull/620) [`c02e846c`](https://github.com/worktile/plait/commit/c02e846c615afe44d474da5eaf97da93646c045a) Thanks [@WBbug](https://github.com/WBbug)! - add a-star algorithms

## 0.29.0

## 0.28.0

### Minor Changes

-   release 0.28.0

## 0.1.0

### Minor Changes

-   [`653109b8`](https://github.com/worktile/plait/commit/653109b836c5707ec03714a801e3a167ad4e6263) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - handle touch target to avoid touch move event not fire

*   [#590](https://github.com/worktile/plait/pull/590) [`3280fac4`](https://github.com/worktile/plait/commit/3280fac4d2b7425e8881539c70c1cdb731afab81) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getTangentSlope and getVectorBySlope for ellipse
    improve ellipse connection handle direction
    improve triangle、trapezoid、right-arrow、left-arrow connection handle direction

-   [#532](https://github.com/worktile/plait/pull/532) [`a7dfd850`](https://github.com/worktile/plait/commit/a7dfd850732c43f99aaff4e336bcda16768b93c0) Thanks [@WBbug](https://github.com/WBbug)! - support keyDown edit text

*   [`b8c9d871`](https://github.com/worktile/plait/commit/b8c9d8718f02af6a15161b044ba7cc6c6a6990a9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - do not show resize handle for geometry when isSelectionMoving is true
    do not show resize handle for geometry text when text is editing

-   [`96b9a236`](https://github.com/worktile/plait/commit/96b9a236b52207766627bbca357b64957e9e4c37) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add GeometryThreshold constant
    fix text foreign object width less 0 error

*   [#572](https://github.com/worktile/plait/pull/572) [`3ea149bf`](https://github.com/worktile/plait/commit/3ea149bff968ac1d02b86fe2526ff6db094fec23) Thanks [@WBbug](https://github.com/WBbug)! - add common Transform

-   [#538](https://github.com/worktile/plait/pull/538) [`4103169e`](https://github.com/worktile/plait/commit/4103169e769bb833166d131386cd4fd0116490de) Thanks [@WBbug](https://github.com/WBbug)! - cancel active when resizing line and add active when end resizing

*   [#546](https://github.com/worktile/plait/pull/546) [`ce969afa`](https://github.com/worktile/plait/commit/ce969afabb146f3d0be01083e59c28f868d16a3c) Thanks [@WBbug](https://github.com/WBbug)! - add other geometry shape

-   [#548](https://github.com/worktile/plait/pull/548) [`b52dadc3`](https://github.com/worktile/plait/commit/b52dadc3ca405b343bd8f48d8cb2d95776df9f2e) Thanks [@WBbug](https://github.com/WBbug)! - add text mask

*   [#569](https://github.com/worktile/plait/pull/569) [`fa40539b`](https://github.com/worktile/plait/commit/fa40539bd764add1936e4fd5a9f27bf2f11965de) Thanks [@WBbug](https://github.com/WBbug)! - support straight line

-   [#544](https://github.com/worktile/plait/pull/544) [`425d323b`](https://github.com/worktile/plait/commit/425d323ba02873f709cf5a41698bec197342485a) Thanks [@WBbug](https://github.com/WBbug)! - support add text on line

*   [#585](https://github.com/worktile/plait/pull/585) [`ba6d2eeb`](https://github.com/worktile/plait/commit/ba6d2eebcb0928a2637e57effe70447b36f5cd80) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line handle direction logic

-   [#601](https://github.com/worktile/plait/pull/601) [`ddd009c8`](https://github.com/worktile/plait/commit/ddd009c857c319b9680bf0395c7a490ac1f10ab2) Thanks [@WBbug](https://github.com/WBbug)! - support image

*   [#531](https://github.com/worktile/plait/pull/531) [`6f41359c`](https://github.com/worktile/plait/commit/6f41359c5e20162e0ce92eb34f9e0b396905d0df) Thanks [@WBbug](https://github.com/WBbug)! - support create and select line

-   [#596](https://github.com/worktile/plait/pull/596) [`9312e350`](https://github.com/worktile/plait/commit/9312e35038237c9b7b25330bab55d9371601a296) Thanks [@WBbug](https://github.com/WBbug)! - support curve

*   [#516](https://github.com/worktile/plait/pull/516) [`d878a467`](https://github.com/worktile/plait/commit/d878a467233b9f894a2fed562800eb6007cfbc3e) Thanks [@WBbug](https://github.com/WBbug)! - support create rectangle

-   [`d8a77123`](https://github.com/worktile/plait/commit/d8a771232a4fc8539abc2408646b55834af2b00c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw line support resize

*   [`2300b4f7`](https://github.com/worktile/plait/commit/2300b4f7853b033df85a7e01b837a810bb5453ec) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add override function getDeletedFragment and handle deleted element by the return result of getDeletedFragment

-   [`ba8e59c4`](https://github.com/worktile/plait/commit/ba8e59c4c6c7180ea3b9b7ec31a58075dd57f1ff) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw geometry support resize

*   [`42cdd3bd`](https://github.com/worktile/plait/commit/42cdd3bd692712c6a117b780a135fff863e4abed) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support draw-element copy and paste

-   [`aedbae54`](https://github.com/worktile/plait/commit/aedbae5464735592f7682335c14cf1e733b9e46d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update geometry stroke width generate logic

*   [#536](https://github.com/worktile/plait/pull/536) [`abf36572`](https://github.com/worktile/plait/commit/abf365723493220ae3c06461a93a38935272e1c7) Thanks [@WBbug](https://github.com/WBbug)! - support line bound geometry

-   [#589](https://github.com/worktile/plait/pull/589) [`1af013ed`](https://github.com/worktile/plait/commit/1af013edf83f5499314ead60424eaab23fb1764e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support standalone component

*   [#526](https://github.com/worktile/plait/pull/526) [`9b2cc192`](https://github.com/worktile/plait/commit/9b2cc192c0dca93aedb51b489f6d11e98e1ba6d5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add common with resize and common active generator

-   [`df94abc0`](https://github.com/worktile/plait/commit/df94abc0a5957e868844fa541a60045b404a84d6) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line arrow drawing

*   [`06a3a57d`](https://github.com/worktile/plait/commit/06a3a57deac23520b9a0b535e27ca7aaf1f0ef8b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - `draw`: support draw elements delete
    `core`: invoke deleteFragment when use press delete or backspace

-   [#534](https://github.com/worktile/plait/pull/534) [`ca2b06aa`](https://github.com/worktile/plait/commit/ca2b06aaad052f352c56f1b323f721d35fd2c854) Thanks [@WBbug](https://github.com/WBbug)! - support draw arrow

### Patch Changes

-   [#592](https://github.com/worktile/plait/pull/592) [`832689e4`](https://github.com/worktile/plait/commit/832689e4b0d41c78136b33bc79244e01c670c24f) Thanks [@Maple13](https://github.com/Maple13)! - build: update peerDependencies

*   [#608](https://github.com/worktile/plait/pull/608) [`6805a1ad`](https://github.com/worktile/plait/commit/6805a1adb7470f49c0f25311b721107cc9c9769e) Thanks [@WBbug](https://github.com/WBbug)! - add handle judge

-   [#559](https://github.com/worktile/plait/pull/559) [`7b4a41f6`](https://github.com/worktile/plait/commit/7b4a41f65cac8b42b11557c1d1266f3f559582d7) Thanks [@WBbug](https://github.com/WBbug)! - add merging when resizing

*   [`06521543`](https://github.com/worktile/plait/commit/065215431516fce35a47919fff1f9caeece38491) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - assign multiple active stroke opacity 0.5
    correct isMoving condition for line

-   [`abaec9c7`](https://github.com/worktile/plait/commit/abaec9c7333c6675ab6b12277f868cfef3bb6746) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use [replaceWith] replace appendChild to avoid g position update when edit text

*   [#568](https://github.com/worktile/plait/pull/568) [`5303802b`](https://github.com/worktile/plait/commit/5303802b50396165663db5b72d82fd720ac89b00) Thanks [@WBbug](https://github.com/WBbug)! - add WithTextPluginKey in common

-   [`59e75dbe`](https://github.com/worktile/plait/commit/59e75dbe03ce59592914fd9ad0e2b80c3d2645c5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modify resize handle diameter from 10 to 8

## 0.1.0-next.10

### Minor Changes

-   [#601](https://github.com/worktile/plait/pull/601) [`ddd009c8`](https://github.com/worktile/plait/commit/ddd009c857c319b9680bf0395c7a490ac1f10ab2) Thanks [@WBbug](https://github.com/WBbug)! - support image

*   [#596](https://github.com/worktile/plait/pull/596) [`9312e350`](https://github.com/worktile/plait/commit/9312e35038237c9b7b25330bab55d9371601a296) Thanks [@WBbug](https://github.com/WBbug)! - support curve

-   [#589](https://github.com/worktile/plait/pull/589) [`1af013ed`](https://github.com/worktile/plait/commit/1af013edf83f5499314ead60424eaab23fb1764e) Thanks [@huanhuanwa](https://github.com/huanhuanwa)! - support standalone component

### Patch Changes

-   [#608](https://github.com/worktile/plait/pull/608) [`6805a1ad`](https://github.com/worktile/plait/commit/6805a1adb7470f49c0f25311b721107cc9c9769e) Thanks [@WBbug](https://github.com/WBbug)! - add handle judge

## 0.1.0-next.9

### Minor Changes

-   [#590](https://github.com/worktile/plait/pull/590) [`3280fac4`](https://github.com/worktile/plait/commit/3280fac4d2b7425e8881539c70c1cdb731afab81) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add getTangentSlope and getVectorBySlope for ellipse
    improve ellipse connection handle direction
    improve triangle、trapezoid、right-arrow、left-arrow connection handle direction

*   [#585](https://github.com/worktile/plait/pull/585) [`ba6d2eeb`](https://github.com/worktile/plait/commit/ba6d2eebcb0928a2637e57effe70447b36f5cd80) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line handle direction logic

### Patch Changes

-   [#592](https://github.com/worktile/plait/pull/592) [`832689e4`](https://github.com/worktile/plait/commit/832689e4b0d41c78136b33bc79244e01c670c24f) Thanks [@Maple13](https://github.com/Maple13)! - build: update peerDependencies

## 0.1.0-next.8

### Patch Changes

-   [`06521543`](https://github.com/worktile/plait/commit/065215431516fce35a47919fff1f9caeece38491) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - assign multiple active stroke opacity 0.5
    correct isMoving condition for line

## 0.1.0-next.7

### Minor Changes

-   [`653109b8`](https://github.com/worktile/plait/commit/653109b836c5707ec03714a801e3a167ad4e6263) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - handle touch target to avoid touch move event not fire

*   [#572](https://github.com/worktile/plait/pull/572) [`3ea149bf`](https://github.com/worktile/plait/commit/3ea149bff968ac1d02b86fe2526ff6db094fec23) Thanks [@WBbug](https://github.com/WBbug)! - add common Transform

-   [`aedbae54`](https://github.com/worktile/plait/commit/aedbae5464735592f7682335c14cf1e733b9e46d) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - update geometry stroke width generate logic

## 0.1.0-next.6

### Minor Changes

-   [#569](https://github.com/worktile/plait/pull/569) [`fa40539b`](https://github.com/worktile/plait/commit/fa40539bd764add1936e4fd5a9f27bf2f11965de) Thanks [@WBbug](https://github.com/WBbug)! - support straight line

*   [`2300b4f7`](https://github.com/worktile/plait/commit/2300b4f7853b033df85a7e01b837a810bb5453ec) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add override function getDeletedFragment and handle deleted element by the return result of getDeletedFragment

### Patch Changes

-   [#568](https://github.com/worktile/plait/pull/568) [`5303802b`](https://github.com/worktile/plait/commit/5303802b50396165663db5b72d82fd720ac89b00) Thanks [@WBbug](https://github.com/WBbug)! - add WithTextPluginKey in common

## 0.1.0-next.5

### Minor Changes

-   [`df94abc0`](https://github.com/worktile/plait/commit/df94abc0a5957e868844fa541a60045b404a84d6) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - improve line arrow drawing

## 0.1.0-next.4

### Minor Changes

-   [`b8c9d871`](https://github.com/worktile/plait/commit/b8c9d8718f02af6a15161b044ba7cc6c6a6990a9) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - do not show resize handle for geometry when isSelectionMoving is true
    do not show resize handle for geometry text when text is editing

### Patch Changes

-   [#559](https://github.com/worktile/plait/pull/559) [`7b4a41f6`](https://github.com/worktile/plait/commit/7b4a41f65cac8b42b11557c1d1266f3f559582d7) Thanks [@WBbug](https://github.com/WBbug)! - add merging when resizing

*   [`abaec9c7`](https://github.com/worktile/plait/commit/abaec9c7333c6675ab6b12277f868cfef3bb6746) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - use [replaceWith] replace appendChild to avoid g position update when edit text

## 0.1.0-next.3

### Minor Changes

-   [`96b9a236`](https://github.com/worktile/plait/commit/96b9a236b52207766627bbca357b64957e9e4c37) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add GeometryThreshold constant
    fix text foreign object width less 0 error

*   [#538](https://github.com/worktile/plait/pull/538) [`4103169e`](https://github.com/worktile/plait/commit/4103169e769bb833166d131386cd4fd0116490de) Thanks [@WBbug](https://github.com/WBbug)! - cancel active when resizing line and add active when end resizing

-   [#546](https://github.com/worktile/plait/pull/546) [`ce969afa`](https://github.com/worktile/plait/commit/ce969afabb146f3d0be01083e59c28f868d16a3c) Thanks [@WBbug](https://github.com/WBbug)! - add other geometry shape

*   [#548](https://github.com/worktile/plait/pull/548) [`b52dadc3`](https://github.com/worktile/plait/commit/b52dadc3ca405b343bd8f48d8cb2d95776df9f2e) Thanks [@WBbug](https://github.com/WBbug)! - add text mask

-   [#544](https://github.com/worktile/plait/pull/544) [`425d323b`](https://github.com/worktile/plait/commit/425d323ba02873f709cf5a41698bec197342485a) Thanks [@WBbug](https://github.com/WBbug)! - support add text on line

*   [#536](https://github.com/worktile/plait/pull/536) [`abf36572`](https://github.com/worktile/plait/commit/abf365723493220ae3c06461a93a38935272e1c7) Thanks [@WBbug](https://github.com/WBbug)! - support line bound geometry

## 0.1.0-next.2

### Minor Changes

-   [#532](https://github.com/worktile/plait/pull/532) [`a7dfd850`](https://github.com/worktile/plait/commit/a7dfd850732c43f99aaff4e336bcda16768b93c0) Thanks [@WBbug](https://github.com/WBbug)! - support keyDown edit text

*   [#531](https://github.com/worktile/plait/pull/531) [`6f41359c`](https://github.com/worktile/plait/commit/6f41359c5e20162e0ce92eb34f9e0b396905d0df) Thanks [@WBbug](https://github.com/WBbug)! - support create and select line

-   [`d8a77123`](https://github.com/worktile/plait/commit/d8a771232a4fc8539abc2408646b55834af2b00c) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw line support resize

*   [`ba8e59c4`](https://github.com/worktile/plait/commit/ba8e59c4c6c7180ea3b9b7ec31a58075dd57f1ff) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - draw geometry support resize

-   [#534](https://github.com/worktile/plait/pull/534) [`ca2b06aa`](https://github.com/worktile/plait/commit/ca2b06aaad052f352c56f1b323f721d35fd2c854) Thanks [@WBbug](https://github.com/WBbug)! - support draw arrow

## 0.1.0-next.1

### Patch Changes

-   [`59e75dbe`](https://github.com/worktile/plait/commit/59e75dbe03ce59592914fd9ad0e2b80c3d2645c5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - modify resize handle diameter from 10 to 8

## 0.1.0-next.0

### Minor Changes

-   [#516](https://github.com/worktile/plait/pull/516) [`d878a467`](https://github.com/worktile/plait/commit/d878a467233b9f894a2fed562800eb6007cfbc3e) Thanks [@WBbug](https://github.com/WBbug)! - support create rectangle

*   [`42cdd3bd`](https://github.com/worktile/plait/commit/42cdd3bd692712c6a117b780a135fff863e4abed) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - support draw-element copy and paste

-   [#526](https://github.com/worktile/plait/pull/526) [`9b2cc192`](https://github.com/worktile/plait/commit/9b2cc192c0dca93aedb51b489f6d11e98e1ba6d5) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - add common with resize and common active generator

*   [`06a3a57d`](https://github.com/worktile/plait/commit/06a3a57deac23520b9a0b535e27ca7aaf1f0ef8b) Thanks [@pubuzhixing8](https://github.com/pubuzhixing8)! - `draw`: support draw elements delete
    `core`: invoke deleteFragment when use press delete or backspace
