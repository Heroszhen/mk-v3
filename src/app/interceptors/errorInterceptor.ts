import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (
        error.status === 401 &&
        !req.url.endsWith('/login_check') &&
        req.headers.has('Authorization')
      ) {
        authService.doLogout();

        const retry = req.clone({
          headers: req.headers.delete('Authorization').set('X-API-KEY', environment.apiKey),
        });
        return next(retry);
      }

      //const message = error.error?.message ?? error.error?.detail ?? "Une erreur est survenue";

      return throwError(() => error);
    }),
  );
};
