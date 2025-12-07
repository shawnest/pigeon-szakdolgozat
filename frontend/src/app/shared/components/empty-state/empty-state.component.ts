import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'app-empty-state',
    templateUrl: './empty-state.component.html',
    styleUrls: ['./empty-state.component.scss']
})
export class EmptyStateComponent {
    @Input() icon: string = 'pi-inbox';
    @Input() title: string = 'No Data';
    @Input() message: string = '';
    @Input() buttonLabel: string = '';
    @Input() buttonIcon: string = '';
    @Output() buttonClick = new EventEmitter<void>();

    onButtonClick(): void {
        this.buttonClick.emit();
    }
}
