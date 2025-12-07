import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'distance'
})
export class DistancePipe implements PipeTransform {
  transform(value: number, decimals: number = 1): string {
    if (value === null || value === undefined) return '';
    return `${value.toFixed(decimals)} km`;
  }
}
