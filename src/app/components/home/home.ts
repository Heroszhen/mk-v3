import { Component } from '@angular/core';
import { BlobBanner } from '../../shared/blob-banner/blob-banner';

@Component({
  imports: [
    BlobBanner
  ],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home { }
