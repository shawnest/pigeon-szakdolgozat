import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService, ConfirmationService } from 'primeng/api';
import { RaceService } from '../../../../core/services/race.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Race } from '../../../../shared/models/race.model';
import { forkJoin } from 'rxjs';

interface RaceEntryResult {
    id: number;
    raceId: number;
    pigeonId: number;
    ringNumber: string;
    color: string;
    sex: string;
    username: string;
    enteredAt: string;
    position?: number;
    score?: number;
}

@Component({
    selector: 'app-race-details',
    templateUrl: './race-details.component.html',
    styleUrls: ['./race-details.component.scss'],
    providers: [MessageService, ConfirmationService]
})
export class RaceDetailsComponent implements OnInit {
    race: Race | null = null;
    raceEntries: RaceEntryResult[] = [];
    entryCount: number = 0;
    loading: boolean = true;
    raceId: number = 0;
    isAdmin: boolean = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private raceService: RaceService,
        private authService: AuthService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) { }

    ngOnInit(): void {
        this.isAdmin = this.authService.isAdmin();
        this.route.params.subscribe(params => {
            this.raceId = +params['id'];
            this.loadRaceDetails();
        });
    }

    loadRaceDetails(): void {
        this.loading = true;

        forkJoin({
            race: this.raceService.getRaceById(this.raceId),
            entries: this.raceService.getRaceEntries(this.raceId),
            count: this.raceService.getRaceEntryCount(this.raceId)
        }).subscribe({
            next: (data) => {
                this.race = data.race;
                this.raceEntries = data.entries.sort((a, b) => {
                    if (a.position && b.position) {
                        return a.position - b.position;
                    }
                    return 0;
                });
                this.entryCount = data.count;
                this.loading = false;
            },
            error: (error) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'Failed to load race details'
                });
                this.loading = false;
            }
        });
    }

    isUpcoming(): boolean {
        if (!this.race) return false;
        return new Date(this.race.liberationDateTime) > new Date();
    }

    isFinished(): boolean {
        if (!this.race) return false;
        return new Date(this.race.liberationDateTime) <= new Date();
    }

    hasResults(): boolean {
        return this.raceEntries.some(entry => entry.position !== undefined && entry.position !== null);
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

    getMedalClass(position: number): string {
        if (position === 1) return 'gold';
        if (position === 2) return 'silver';
        if (position === 3) return 'bronze';
        return '';
    }

    getMedalIcon(position: number): string {
        if (position <= 3) return 'pi-trophy';
        return 'pi-circle-fill';
    }

    enterRace(): void {
        this.router.navigate(['/races/enter']);
    }

    goBack(): void {
        this.router.navigate(['/races']);
    }

    finalizeRace(): void {
        this.confirmationService.confirm({
            message: 'Are you sure you want to finalize this race? This will calculate positions and scores for all entries.',
            header: 'Finalize Race',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.raceService.finalizeRace(this.raceId).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Success',
                            detail: 'Race finalized successfully'
                        });
                        this.loadRaceDetails();
                    },
                    error: (error) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Error',
                            detail: error.message || 'Failed to finalize race'
                        });
                    }
                });
            }
        });
    }
}
