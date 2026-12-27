import { Component, inject, OnInit, signal } from '@angular/core';
import { Video } from '../../models/funny';
import { Video as VideoDetail } from '../../models/actress';
import { FunnyService } from '../../services/funny.service';
import { finalize, Subscription } from 'rxjs';
import { StoreService } from '../../services/store.service';
import { CollectionResponse } from '../../models/blog';
import { NgxPaginationModule } from 'ngx-pagination';
import { Paginator } from '../../shared/paginator/paginator';
import { VideoPlayer } from '../../shared/video-player/video-player';

@Component({
  imports: [Paginator, NgxPaginationModule, VideoPlayer],
  selector: 'app-funny',
  styleUrl: './funny.scss',
  templateUrl: './funny.html',
})
export class Funny implements OnInit {
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 12;
  protected readonly videos = signal<Video[]>([]);
  protected readonly funnyService = inject(FunnyService);
  private request?: Subscription;
  protected readonly storeService = inject(StoreService);
  protected readonly video = signal<VideoDetail | null>(null);
  protected readonly openedModal = signal<boolean>(false);
  protected readonly videoContainerWidth = signal<number>(window.innerWidth - 20);

  ngOnInit() {
    this.getVideos();
  }

  private getVideos() {
    this.request?.unsubscribe();
    this.storeService.loader2Message$.next(['Recherche en cours']);

    const params: Record<string, string | number | string[]> = {};

    this.request = this.funnyService
      .getVideos({ page: this.page(), itemsPerPage: this.itemsPerPage, ...params })
      .pipe(finalize(() => this.storeService.loader2Message$.next([null])))
      .subscribe({
        next: (data: CollectionResponse<Video>) => {
          this.videos.set(data.member);
          this.totalItems.set(data.totalItems);
        },
      });
  }

  protected onPageChange(page: number) {
    this.page.set(page);
    this.getVideos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected getVideo(videoId: string) {
    this.video.set(null);
    this.openedModal.set(true);

    this.funnyService.getVideo(videoId).subscribe({
      next: (data: VideoDetail) => {
        this.video.set(data);
      },
    });
  }
}
