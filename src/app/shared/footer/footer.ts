import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  private installEvent: BeforeInstallPromptEvent | null = null;
  protected readonly canInstall = signal(false);

  @HostListener('window:beforeinstallprompt', ['$event'])
  protected onBeforeInstallPrompt(event: Event): void {
    event.preventDefault(); 
    this.installEvent = event as BeforeInstallPromptEvent;
    this.canInstall.set(true);console.log("olll")
  }

  @HostListener('window:appinstalled')
  protected onAppInstalled(): void {
    this.installEvent = null;
    this.canInstall.set(false);
  }

  protected async install(): Promise<void> {console.log(this.installEvent)
    if (!this.installEvent) {
      return;
    }
    await this.installEvent.prompt();
    await this.installEvent.userChoice;
    this.installEvent = null;
    this.canInstall.set(false);
  }
}
