import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
    /**
     * Validates ring number format (e.g., "BE-2023-1234567")
     */
    static ringNumber(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            if (!control.value) {
                return null;
            }

            const ringNumberPattern = /^[A-Z]{2}-\d{4}-\d{7}$/;
            const valid = ringNumberPattern.test(control.value);

            return valid ? null : { invalidRingNumber: { value: control.value } };
        };
    }

    /**
     * Validates that date is in the future
     */
    static futureDate(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            if (!control.value) {
                return null;
            }

            const inputDate = new Date(control.value);
            const now = new Date();

            return inputDate > now ? null : { pastDate: { value: control.value } };
        };
    }

    /**
     * Validates positive number
     */
    static positiveNumber(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            if (!control.value) {
                return null;
            }

            const value = Number(control.value);
            return value > 0 ? null : { notPositive: { value: control.value } };
        };
    }

    /**
     * Validates distance range (1-1000 km)
     */
    static distanceRange(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            if (!control.value) {
                return null;
            }

            const value = Number(control.value);
            const valid = value >= 1 && value <= 1000;

            return valid ? null : { invalidDistance: { value: control.value } };
        };
    }

    /**
     * Validates year range (current year ± 10 years)
     */
    static yearRange(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            if (!control.value) {
                return null;
            }

            const currentYear = new Date().getFullYear();
            const value = Number(control.value);
            const valid = value >= currentYear - 10 && value <= currentYear + 10;

            return valid ? null : { invalidYear: { value: control.value } };
        };
    }
}
