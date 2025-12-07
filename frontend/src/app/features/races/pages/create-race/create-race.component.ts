import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../../../core/services/auth.service';
import { environment } from '../../../../../environments/environment';

interface CreateRaceRequest {
  location: string;
  distance: number;
  liberationDateTime: string;
}

@Component({
  selector: 'app-create-race',
  templateUrl: './create-race.component.html',
  styleUrls: ['./create-race.component.scss'],
  providers: [MessageService]
})
export class CreateRaceComponent implements OnInit {
  raceForm!: FormGroup;
  submitting = false;
  minDate: Date = new Date();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private authService: AuthService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAdmin()) {
      this.messageService.add({
        severity: 'error',
        summary: 'Access Denied',
        detail: 'You must be an admin to create races'
      });
      this.router.navigate(['/races']);
      return;
    }

    this.initForm();
  }

  initForm(): void {
    this.raceForm = this.fb.group({
      location: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      distance: ['', [Validators.required, Validators.min(1), Validators.max(10000)]],
      liberationDateTime: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.raceForm.invalid) {
      Object.keys(this.raceForm.controls).forEach(key => {
        this.raceForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.submitting = true;
    const formValue = this.raceForm.value;
    
    const request: CreateRaceRequest = {
      location: formValue.location,
      distance: parseFloat(formValue.distance),
      liberationDateTime: new Date(formValue.liberationDateTime).toISOString()
    };

    this.createRace(request);
  }

  createRace(request: CreateRaceRequest): void {
    const apiUrl = `${environment.apiUrl}/races`;
    
    this.http.post(apiUrl, request).subscribe({
      next: () => {
        this.submitting = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Race created successfully!'
        });
        setTimeout(() => {
          this.router.navigate(['/races']);
        }, 1500);
      },
      error: (error: any) => {
        this.submitting = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error.error?.message || 'Failed to create race'
        });
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.raceForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.raceForm.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) return `${fieldName} is required`;
    if (field.errors['minlength']) return `${fieldName} is too short`;
    if (field.errors['maxlength']) return `${fieldName} is too long`;
    if (field.errors['min']) return `${fieldName} must be at least ${field.errors['min'].min}`;
    if (field.errors['max']) return `${fieldName} must be at most ${field.errors['max'].max}`;

    return 'Invalid value';
  }

  cancel(): void {
    this.router.navigate(['/races']);
  }
}
