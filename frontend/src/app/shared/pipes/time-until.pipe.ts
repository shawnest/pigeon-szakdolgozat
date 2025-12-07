import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeUntil'
})
export class TimeUntilPipe implements PipeTransform {
  transform(value: string | Date): string {
    if (!value) return '';
    
    const targetDate = typeof value === 'string' ? new Date(value) : value;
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
}
