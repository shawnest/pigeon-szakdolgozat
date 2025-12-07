import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordMatchValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password');
    const passwordConfirmation = control.get('passwordConfirmation');

    if (!password || !passwordConfirmation) {
      return null;
    }

    if (passwordConfirmation.errors && !passwordConfirmation.errors['passwordMismatch']) {
      return null;
    }

    if (password.value !== passwordConfirmation.value) {
      passwordConfirmation.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      passwordConfirmation.setErrors(null);
      return null;
    }
  };
}
