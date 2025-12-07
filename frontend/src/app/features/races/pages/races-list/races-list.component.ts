import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { RaceService } from '../../../../core/services/race.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Race } from '../../../../shared/models/race.model';

@Component({
  selector: 'app-races-list',
  templateUrl: './races-list.component.html',
  styleUrls: ['./races-list.component.scss'],
  providers: [MessageService]
})
export class RacesListComponent implements OnInit {
  allRaces: Race[] = [];
  upcomingRaces: Race[] = [];
  finishedRaces: Race[] = [];
  loading = true;
  activeTab = 0;

  constructor(
    private raceService: RaceService,
    private messageService: MessageService,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadRaces();
  }

  loadRaces(): void {
    this.loading = true;
    this.raceService.getAllRaces().subscribe({
      next: (races) => {
        this.allRaces = races;
        this.categorizeRaces(races);
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load races'
        });
      }
    });
  }

  private categorizeRaces(races: Race[]): void {
    const now = new Date();
    this.upcomingRaces = races.filter(race => new Date(race.liberationDateTime) > now);
    this.finishedRaces = races.filter(race => new Date(race.liberationDateTime) <= now);
  }

  getRaceStatus(race: Race): string {
    const now = new Date();
    const raceDate = new Date(race.liberationDateTime);

    if (raceDate > now) {
      return 'upcoming';
    } else {
      return 'finished';
    }
  }

  getTimeUntilRace(race: Race): string {
    const now = new Date();
    const raceDate = new Date(race.liberationDateTime);
    const diff = raceDate.getTime() - now.getTime();

    if (diff < 0) {
      return 'Finished';
    }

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

  viewRaceDetails(raceId: number): void {
    this.router.navigate(['/races', raceId]);
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  createRace(): void {
    this.router.navigate(['/races/create']);
  }
}
