import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { RaceService, CreateRaceEntryRequest } from '../../../../core/services/race.service';
import { PigeonService } from '../../../../core/services/pigeon.service';
import { Race } from '../../../../shared/models/race.model';
import { Pigeon } from '../../../../shared/models/pigeon.model';

@Component({
  selector: 'app-race-entry',
  templateUrl: './race-entry.component.html',
  styleUrls: ['./race-entry.component.scss'],
  providers: [MessageService]
})
export class RaceEntryComponent implements OnInit {
  upcomingRaces: Race[] = [];
  myPigeons: Pigeon[] = [];
  selectedRace: Race | null = null;
  selectedPigeons: Pigeon[] = [];
  enteredPigeons: Map<number, number[]> = new Map();
  loading = true;
  submitting = false;
  loadingEntries = false;

  constructor(
    private raceService: RaceService,
    private pigeonService: PigeonService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    
    Promise.all([
      this.raceService.getUpcomingRaces().toPromise(),
      this.pigeonService.getMyPigeons().toPromise(),
      this.raceService.getMyEntries().toPromise()
    ]).then(([races, pigeons, entries]) => {
      this.upcomingRaces = races || [];
      this.myPigeons = pigeons || [];
      
      this.enteredPigeons.clear();
      (entries || []).forEach((entry: any) => {
        if (!this.enteredPigeons.has(entry.raceId)) {
          this.enteredPigeons.set(entry.raceId, []);
        }
        this.enteredPigeons.get(entry.raceId)!.push(entry.pigeonId);
      });
      
      this.loading = false;
    }).catch(error => {
      this.loading = false;
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to load data'
      });
    });
  }

  onRaceSelect(race: Race): void {
    this.selectedRace = race;
    this.selectedPigeons = [];
  }

  togglePigeonSelection(pigeon: Pigeon): void {
    if (this.isPigeonEntered(pigeon)) {
      this.withdrawPigeon(pigeon);
      return;
    }

    const index = this.selectedPigeons.findIndex(p => p.id === pigeon.id);
    if (index > -1) {
      this.selectedPigeons.splice(index, 1);
    } else {
      this.selectedPigeons.push(pigeon);
    }
  }

  isPigeonSelected(pigeon: Pigeon): boolean {
    return this.selectedPigeons.some(p => p.id === pigeon.id);
  }

  isPigeonEntered(pigeon: Pigeon): boolean {
    if (!this.selectedRace) return false;
    const enteredIds = this.enteredPigeons.get(this.selectedRace.id) || [];
    return enteredIds.includes(pigeon.id);
  }

  withdrawPigeon(pigeon: Pigeon): void {
    if (!this.selectedRace) return;

    this.loadingEntries = true;
    this.raceService.withdrawEntry(this.selectedRace.id, pigeon.id).subscribe({
      next: () => {
        const enteredIds = this.enteredPigeons.get(this.selectedRace!.id) || [];
        const index = enteredIds.indexOf(pigeon.id);
        if (index > -1) {
          enteredIds.splice(index, 1);
        }
        
        this.loadingEntries = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: `${pigeon.ringNumber} withdrawn from race`
        });
      },
      error: () => {
        this.loadingEntries = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to withdraw pigeon'
        });
      }
    });
  }

  getEnteredCount(raceId: number): number {
    return (this.enteredPigeons.get(raceId) || []).length;
  }

  submitEntries(): void {
    if (!this.selectedRace || this.selectedPigeons.length === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please select a race and at least one pigeon'
      });
      return;
    }

    this.submitting = true;
    const entries: CreateRaceEntryRequest[] = this.selectedPigeons.map(pigeon => ({
      raceId: this.selectedRace!.id,
      pigeonId: pigeon.id
    }));

    let completed = 0;
    let failed = 0;

    entries.forEach(entry => {
      this.raceService.createEntry(entry).subscribe({
        next: () => {
          completed++;
          if (completed + failed === entries.length) {
            this.handleSubmissionComplete(completed, failed);
          }
        },
        error: () => {
          failed++;
          if (completed + failed === entries.length) {
            this.handleSubmissionComplete(completed, failed);
          }
        }
      });
    });
  }

  private handleSubmissionComplete(completed: number, failed: number): void {
    this.submitting = false;
    
    if (failed === 0) {
      if (this.selectedRace) {
        if (!this.enteredPigeons.has(this.selectedRace.id)) {
          this.enteredPigeons.set(this.selectedRace.id, []);
        }
        const enteredIds = this.enteredPigeons.get(this.selectedRace.id)!;
        this.selectedPigeons.forEach(pigeon => {
          if (!enteredIds.includes(pigeon.id)) {
            enteredIds.push(pigeon.id);
          }
        });
      }
      
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: `Successfully entered ${completed} pigeon(s) to the race!`
      });
      this.selectedPigeons = [];
    } else if (completed > 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Partial Success',
        detail: `Entered ${completed} pigeon(s), but ${failed} failed`
      });
      this.selectedPigeons = [];
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to enter pigeons to the race'
      });
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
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

  getTimeUntilRace(race: Race): string {
    const now = new Date();
    const raceDate = new Date(race.liberationDateTime);
    const diff = raceDate.getTime() - now.getTime();
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h`;
    } else if (hours > 0) {
      return `${hours}h`;
    } else {
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      return `${minutes}m`;
    }
  }
}
