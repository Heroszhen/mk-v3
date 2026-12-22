import { Component, input } from '@angular/core';
import { Video } from '../../models/actress';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-video-card',
  styleUrl: './video-card.scss',
  templateUrl: './video-card.html',
})
export class VideoCard {
  readonly video = input.required<Video>();
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;
}
