import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Input, inject } from '@angular/core';
import { CommonImageItem, ImageBaseComponent } from '@plait/common';
import { PlaitBoard, PlaitElement, RectangleClient } from '@plait/core';

@Component({
    selector: 'app-plait-image',
    template: ` <img [src]="imageItem.url" draggable="false" [width]="imageItem.width" [height]="imageItem.height" /> `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true
})
export class PlaitImageComponent extends ImageBaseComponent {
    protected elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
    cdr = inject(ChangeDetectorRef);

    _imageItem!: CommonImageItem;

    @Input() declare board: PlaitBoard;

    @Input() declare element: PlaitElement;

    @Input()
    override set isFocus(value: boolean) {
        super.isFocus = value;
    }

    override get isFocus() {
        return super.isFocus;
    }

    @Input() getRectangle!: () => RectangleClient;

    @Input()
    set imageItem(value: CommonImageItem) {
        this._imageItem = value;
        this.cdr.markForCheck();
    }

    get imageItem() {
        return this._imageItem;
    }

    constructor() {
        super();
    }

    nativeElement() {
        return this.elementRef.nativeElement;
    }
}
