import { Directive } from '@angular/core';
import { MessageService } from 'primeng/api';

@Directive()
export abstract class BaseDataComponent {
  loading = false;

  constructor(protected messageService: MessageService) {}

  protected handleError(message: string = 'An error occurred', error?: any) {
    this.loading = false;
    console.error('Error:', error);
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: message
    });
  }

  protected handleSuccess(message: string) {
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: message
    });
  }

  protected handleWarning(message: string) {
    this.messageService.add({
      severity: 'warn',
      summary: 'Warning',
      detail: message
    });
  }

  protected handleInfo(message: string) {
    this.messageService.add({
      severity: 'info',
      summary: 'Info',
      detail: message
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatDistance(distance: number): string {
    return `${distance.toFixed(1)} km`;
  }

  getTimeUntilRace(race: any): string {
    const targetDate = new Date(race.liberationDateTime);
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff < 0) return 'Started';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) {
      return `${days}d ${hours}h`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  }

  getRaceStatus(race: any): 'upcoming' | 'finished' {
    return new Date(race.liberationDateTime) > new Date() ? 'upcoming' : 'finished';
  }
}
