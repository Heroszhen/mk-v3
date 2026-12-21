import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-loader2',
  styleUrl: './loader2.scss',
  templateUrl: './loader2.html',
})
export class Loader2 {
  readonly message = input<string>('En cours...');
}
