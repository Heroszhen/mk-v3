import { Component, signal } from '@angular/core';
import { BlobBanner } from '../../shared/blob-banner/blob-banner';
import { FormsModule } from '@angular/forms';
import { Logup as LogupM } from '../../models/Logup';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BlobBanner, FormsModule, RouterLink],
  selector: 'app-logup',
  styleUrl: './logup.scss',
  templateUrl: './logup.html',
})
export class Logup {
  protected readonly logupM = new LogupM();
  protected readonly showPassword = signal(false);
  protected readonly errMsg = signal<string | null>(null);

  submit() {
    this.errMsg.set("L'inscription n'est pas encore ouverte");
  }
}
