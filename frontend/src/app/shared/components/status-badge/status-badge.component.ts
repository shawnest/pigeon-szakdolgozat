import { Component, Input } from '@angular/core';

export type BadgeType = 'upcoming' | 'finished';

@Component({
    selector: 'app-status-badge',
    templateUrl: './status-badge.component.html',
    styleUrls: ['./status-badge.component.scss']
})
export class StatusBadgeComponent {
    @Input() type: BadgeType = 'upcoming';
    @Input() icon: string = '';
    @Input() label: string = '';
}
