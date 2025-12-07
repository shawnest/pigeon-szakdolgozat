import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { PigeonService } from '../../../../core/services/pigeon.service';
import { Pigeon } from '../../../../shared/models/pigeon.model';

@Component({
  selector: 'app-my-loft',
  templateUrl: './my-loft.component.html',
  styleUrls: ['./my-loft.component.scss'],
  providers: [MessageService]
})
export class MyLoftComponent implements OnInit {
  pigeons: Pigeon[] = [];
  loading = true;

  constructor(
    private pigeonService: PigeonService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPigeons();
  }

  loadPigeons(): void {
    this.loading = true;
    this.pigeonService.getMyPigeons().subscribe({
      next: (pigeons) => {
        this.pigeons = pigeons;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load pigeons'
        });
      }
    });
  }

  getSexIcon(sex: string): string {
    return sex === 'MALE' ? 'pi pi-mars' : 'pi pi-venus';
  }

  getAbilityColor(ability: number): string {
    if (ability >= 80) return '#10b981';
    if (ability >= 60) return '#3b82f6';
    if (ability >= 40) return '#f59e0b';
    return '#ef4444';
  }
}
