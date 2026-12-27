import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ActressService } from '../../../services/actress.service';
import { ActressDetail } from '../../../models/actress';
import { BlobBanner } from '../../../shared/blob-banner/blob-banner';
import { environment } from '../../../../environments/environment';
import { NgxMasonryModule, NgxMasonryOptions } from 'ngx-masonry';
import { ImagePlayer } from '../../../shared/image-player/image-player';
import { SafePipe } from '../../../pipes/safe.pipe';
import { VideoCard } from '../../../shared/video-card/video-card';
import { StoreService } from '../../../services/store.service';
import { finalize } from 'rxjs';

@Component({
  imports: [BlobBanner, RouterLink, NgxMasonryModule, ImagePlayer, SafePipe, VideoCard],
  selector: 'app-actress',
  styleUrl: './actress.scss',
  templateUrl: './actress.html',
})
export class Actress implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly actressService = inject(ActressService);
  readonly actress = signal<ActressDetail | null>(null);
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;
  protected readonly detailSection = signal<number>(1);
  readonly masonryOptions: NgxMasonryOptions = {
    resize: true,
    initLayout: true,
  };
  protected readonly bigImages = signal<string[]>([]);
  private readonly storeService = inject(StoreService);

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.storeService.loaderMessage$.next(['Chargement en cours']);
      this.actressService
        .getActress(id)
        .pipe(finalize(() => this.storeService.loaderMessage$.next([null])))
        .subscribe({
          next: (data: ActressDetail) => {
            this.actress.set(data);
          },
        });
    }
  }

  toggleBigImage(event: string[] | null) {
    if (event === null) {
      this.bigImages.set([]);
    } else {
      this.bigImages.set(event.map((url) => this.s3EndPoint + url));
    }
  }
}
