import { ChangeDetectionStrategy, Component, ElementRef, Input, OnInit, inject } from '@angular/core';
import { PlaitBoard } from '@plait/core';
import { FlowEdgeLabelIconBaseComponent, FlowElement, LabelIconItem } from '@plait/flow';

/* eslint-disable @angular-eslint/component-selector */
@Component({
    selector: 'flow-edge-label-icon',
    template: ` {{ iconItem.name }} `,
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconComponent extends FlowEdgeLabelIconBaseComponent implements OnInit {
    @Input() declare fontSize: number;

    @Input() declare iconItem: LabelIconItem;

    @Input() declare board: PlaitBoard;

    @Input() declare element: FlowElement;

    elementRef = inject(ElementRef<HTMLElement>);

    nativeElement(): HTMLElement {
        return this.elementRef.nativeElement;
    }

    ngOnInit(): void {
        super.initialize();
    }
}
