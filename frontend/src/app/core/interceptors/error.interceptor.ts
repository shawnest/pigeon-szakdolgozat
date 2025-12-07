import { Injectable } from '@angular/core';
import {
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpInterceptor,
    HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MessageService } from 'primeng/api';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

    constructor(private messageService: MessageService) { }

    intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        return next.handle(request).pipe(
            catchError((error: HttpErrorResponse) => {
                const errorMessage = this.getErrorMessage(error);

                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: errorMessage,
                    life: 5000
                });

                return throwError(() => error);
            })
        );
    }

    private getErrorMessage(error: HttpErrorResponse): string {
        if (error.error instanceof ErrorEvent) {
            return `Error: ${error.error.message}`;
        }

        switch (error.status) {
            case 400:
                return error.error?.message || 'Invalid request. Please check your input.';
            case 401:
                return 'Unauthorized. Please log in.';
            case 403:
                return 'Access denied. You do not have permission.';
            case 404:
                return 'Resource not found.';
            case 409:
                return error.error?.message || 'Conflict. Resource already exists.';
            case 500:
                return 'Server error. Please try again later.';
            default:
                return error.error?.message || `Server returned code ${error.status}`;
        }
    }
}
