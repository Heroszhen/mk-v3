import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-blob-banner',
  styleUrl: './blob-banner.scss',
  templateUrl: './blob-banner.html',
})
export class BlobBanner {
  readonly height = input<number | null>(260);
}
