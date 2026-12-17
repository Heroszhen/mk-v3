import { inject } from "@angular/core";
import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { catchError, throwError } from "rxjs";
import { AuthService } from "../services/auth.service";

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService);

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            if (error.status === 401 && !req.url.endsWith("/login_check")) {
                authService.doLogout();
            }

            //const message = error.error?.message ?? error.error?.detail ?? "Une erreur est survenue";

            return throwError(() => error);
        }),
    );
}