import { Component, inject, OnInit, signal } from '@angular/core';
import { ActressService } from '../../../services/actress.service';
import { ActressPhoto } from '../../../models/actress';
import { CollectionResponse } from '../../../models/blog';
import { environment } from '../../../../environments/environment';
import { NgxMasonryModule, NgxMasonryOptions } from 'ngx-masonry';
import { Paginator } from '../../../shared/paginator/paginator';
import { NgxPaginationModule } from 'ngx-pagination';
import { ImagePlayer } from '../../../shared/image-player/image-player';
import { finalize, Subscription } from 'rxjs';
import { RouterLink } from '@angular/router';
import { StoreService } from '../../../services/store.service';

@Component({
  imports: [NgxMasonryModule, Paginator, NgxPaginationModule, ImagePlayer, RouterLink],
  selector: 'app-photos',
  styleUrl: './photos.scss',
  templateUrl: './photos.html',
})
export class Photos implements OnInit {
  private readonly actressService = inject(ActressService);
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 16;
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;
  protected readonly photos = signal<ActressPhoto[]>([]);
  readonly masonryOptions: NgxMasonryOptions = {
    resize: true,
    initLayout: true,
  };
  protected readonly bigImages = signal<string[]>([]);
  private request?: Subscription;
  protected readonly storeService = inject(StoreService);

  ngOnInit() {
    this.getPhotos();
  }

  private getPhotos() {
    this.request?.unsubscribe();
    this.storeService.loader2Message$.next(['Recherche en cours']);

    const params: Record<string, string | number | string[]> = {};

    this.photos.set([]);
    this.request = this.actressService
      .getActressPhotos({ page: this.page(), itemsPerPage: this.itemsPerPage, ...params })
      .pipe(finalize(() => this.storeService.loader2Message$.next([null])))
      .subscribe({
        next: (data: CollectionResponse<ActressPhoto>) => {
          this.photos.set(data.member);
          this.totalItems.set(data.totalItems);
        },
      });
  }

  protected onPageChange(page: number) {
    this.page.set(page);
    this.getPhotos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleBigImage(event: string[] | null) {
    if (event === null) {
      this.bigImages.set([]);
    } else {
      this.bigImages.set(event.map((url) => this.s3EndPoint + url));
    }
  }
}
