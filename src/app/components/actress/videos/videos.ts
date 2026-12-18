import { Component, inject, OnInit, signal } from '@angular/core';
import { Video } from '../../../models/actress';
import { ActressService } from '../../../services/actress.service';
import { CollectionResponse } from '../../../models/blog';
import { environment } from '../../../../environments/environment';
import { RouterLink } from '@angular/router';
import { Paginator } from '../../../shared/paginator/paginator';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  imports: [RouterLink, Paginator, NgxPaginationModule],
  selector: 'app-videos',
  styleUrl: './videos.scss',
  templateUrl: './videos.html',
})
export class Videos implements OnInit {
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 6;
  protected readonly videos = signal<Video[]>([]);
  protected readonly actressService = inject(ActressService);
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;

  ngOnInit() {
    this.getVideos();
  }

  private getVideos() {
    this.actressService
      .getVideos({ page: this.page(), itemsPerPage: this.itemsPerPage })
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
