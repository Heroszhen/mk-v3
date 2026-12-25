import { Component, inject, OnInit, signal } from '@angular/core';
import { Video } from '../../models/funny';
import { FunnyService } from '../../services/funny.service';
import { finalize, Subscription } from 'rxjs';
import { StoreService } from '../../services/store.service';
import { CollectionResponse } from '../../models/blog';
import { NgxPaginationModule } from 'ngx-pagination';
import { Paginator } from '../../shared/paginator/paginator';

@Component({
  imports: [Paginator, NgxPaginationModule],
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

  ngOnInit() {
    this.getVideos();
  }

  private getVideos() {
    this.request?.unsubscribe();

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
}
