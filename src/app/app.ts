import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './shared/nav/nav';
import { Footer } from './shared/footer/footer';
import { Loader } from './shared/loader/loader';
import { StoreService } from './services/store.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from './services/auth.service';

@Component({
  imports: [RouterOutlet, Nav, Footer, Loader],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly storeService = inject(StoreService);
  protected readonly loaderMessage = toSignal(this.storeService.loaderMessage$, {
    requireSync: true,
  });
  private readonly authService = inject(AuthService);

  ngOnInit() {
    this.authService.getProfile();
  }
}
