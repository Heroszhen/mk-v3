import { Component } from '@angular/core';
import { BlobBanner } from '../../shared/blob-banner/blob-banner';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BlobBanner, RouterLink],
  selector: 'app-not-found',
  styleUrl: './not-found.scss',
  templateUrl: './not-found.html',
})
export class NotFound {}
