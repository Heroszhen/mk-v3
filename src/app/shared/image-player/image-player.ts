import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-image-player',
  styleUrl: './image-player.scss',
  templateUrl: './image-player.html',
})
export class ImagePlayer {
  readonly images = input.required<string[]>();
  readonly closed = output<null>();
}
