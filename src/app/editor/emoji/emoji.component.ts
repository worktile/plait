import { ChangeDetectionStrategy, Component, ElementRef, Input, OnInit, inject } from '@angular/core';
import { PlaitBoard } from '@plait/core';
import { EmojiData, EmojiItem, MindElement, MindEmojiBaseComponent } from '@plait/mind';

@Component({
    selector: 'app-mind-node-emoji',
    template: ``,
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MindEmojiComponent extends MindEmojiBaseComponent implements OnInit {
    @Input() declare fontSize: number;

    @Input() declare emojiItem: EmojiItem;

    @Input() declare board: PlaitBoard;

    @Input() declare element: MindElement<EmojiData>;

    elementRef = inject(ElementRef<HTMLElement>);

    nativeElement() {
        return this.elementRef.nativeElement;
    }

    ngOnInit(): void {
        this.nativeElement().innerHTML = this.emojiItem.name;
        this.nativeElement().style.fontSize = `${this.fontSize}px`;
    }
}
