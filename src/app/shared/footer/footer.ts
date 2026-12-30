import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { installEvent } from '../../app';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  protected async install(): Promise<void> {
    const event = installEvent();
    if (!event) {
      return;
    }
    await event.prompt();
    await event.userChoice;
    installEvent.set(null);
  }
}
