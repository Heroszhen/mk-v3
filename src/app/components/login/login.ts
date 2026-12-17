import { Component, inject } from '@angular/core';
import { FormsModule } from "@angular/forms";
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
  protected readonly loginM = new LoginM();
  private readonly authService = inject(AuthService);
  private readonly storeService = inject(StoreService);
  private readonly router = inject(Router);

  submit() {
    this.storeService.loaderMessage$.next(['Connexion en cours']);
    this.authService
      .doLogin(this.loginM)
      .pipe(finalize(() => this.storeService.loaderMessage$.next([null])))
      .subscribe({
        next: async (data: LoginResponse) => {
          this.setLogin(data.token);
        },
        error: () => { },
      });
  }

  private setLogin(token: string) {
    localStorage.setItem("token", token);
    this.router.navigateByUrl("/", { replaceUrl: true });
    this.authService.getProfile();
  }
}
