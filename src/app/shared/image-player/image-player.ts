import { Component, CUSTOM_ELEMENTS_SCHEMA, input, output } from '@angular/core';
import { register } from 'swiper/element/bundle';

register();

@Component({
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-image-player',
  styleUrl: './image-player.scss',
  templateUrl: './image-player.html',
})
export class ImagePlayer {
  readonly images = input.required<string[]>();
  readonly closed = output<null>();

  // constructor() {
  //   document.body.classList.add('overflow-hidden');
  //   inject(DestroyRef).onDestroy(() => document.body.classList.remove('overflow-hidden'));
  // }
}
