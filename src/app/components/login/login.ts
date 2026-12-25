import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Login as LoginM } from '../../models/Login';
import { AuthService, LoginResponse } from '../../services/auth.service';
import { StoreService } from '../../services/store.service';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  protected readonly errMsg = signal<string | null>(null);
  protected readonly loginM = new LoginM();
  private readonly authService = inject(AuthService);
  private readonly storeService = inject(StoreService);
  private readonly router = inject(Router);
  protected readonly showPassword = signal(false);

  submit() {
    this.errMsg.set(null);
    this.storeService.loaderMessage$.next(['Connexion en cours']);
    this.authService
      .doLogin(this.loginM)
      .pipe(finalize(() => this.storeService.loaderMessage$.next([null])))
      .subscribe({
        next: async (data: LoginResponse) => {
          this.setLogin(data.token);
        },
        error: () => {
          this.errMsg.set('Mail ou mot de passe incorrect');
        },
      });
  }

  private setLogin(token: string) {
    localStorage.setItem('token', token);
    this.authService.getProfile();
    this.router.navigateByUrl('/', { replaceUrl: true });
  }
}
