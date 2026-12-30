import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './shared/nav/nav';
import { Footer } from './shared/footer/footer';
import { Loader } from './shared/loader/loader';
import { StoreService } from './services/store.service';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Loader2 } from './shared/loader2/loader2';
import { Dancer } from './shared/dancer/dancer';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs';
import { Location } from '@angular/common';

export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const installEvent = signal<BeforeInstallPromptEvent | null>(null);

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installEvent.set(event as BeforeInstallPromptEvent);
});

window.addEventListener('appinstalled', () => installEvent.set(null));

@Component({
  imports: [RouterOutlet, Nav, Footer, Loader, Loader2, Dancer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly storeService = inject(StoreService);
  protected readonly loaderMessage = toSignal(this.storeService.loaderMessage$, {
    requireSync: true,
  });
  protected readonly loader2Message = toSignal(this.storeService.loader2Message$, {
    requireSync: true,
  });

  private readonly swUpdate = inject(SwUpdate);
  private readonly location = inject(Location);

  constructor() {
    if (this.swUpdate.isEnabled) {
      this.swUpdate.versionUpdates
        .pipe(
          filter((event): event is VersionReadyEvent => event.type === 'VERSION_READY'),
          takeUntilDestroyed(),
        )
        .subscribe(() => {
          if (confirm('Une nouvelle version est disponible. Recharger maintenant ?')) {
            document.location.reload();
          }
        });
    }
  }

  protected goBack(): void {
    this.location.back();
  }
}
