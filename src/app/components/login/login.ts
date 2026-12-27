import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Login as LoginM } from '../../models/Login';
import { AuthService, LoginResponse } from '../../services/auth.service';
import { StoreService } from '../../services/store.service';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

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
  private readonly googleButton = viewChild<ElementRef<HTMLButtonElement>>('googleButton');
  private readonly formButton = viewChild<ElementRef<HTMLButtonElement>>('formButton');

  constructor() {
    afterNextRender(() => {
      const element = this.googleButton()?.nativeElement;
      if (!element || typeof google === 'undefined') {
        return;
      }

      google.accounts.id.initialize({
        client_id: environment.googleClientId,
        callback: (response) => this.googleLogin(response.credential),
      });
      google.accounts.id.renderButton(element, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        locale: 'fr',
        width: this.formButton()?.nativeElement.clientWidth ?? 360,
      });
    });
  }

  private googleLogin(credential: string): void {
    this.storeService.loaderMessage$.next(['Connexion en cours']);
    this.authService
      .doGoogleLogin(credential)
      .pipe(finalize(() => this.storeService.loaderMessage$.next([null])))
      .subscribe({
        next: (data: LoginResponse) => this.setLogin(data.token),
        error: () => this.errMsg.set('Connexion Google impossible'),
      });
  }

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
