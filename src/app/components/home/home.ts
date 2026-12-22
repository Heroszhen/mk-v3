import { Component, inject, OnInit, signal } from '@angular/core';
import { BlobBanner } from '../../shared/blob-banner/blob-banner';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { map } from 'rxjs';
import { Article, CollectionResponse } from '../../models/blog';
import { DatePipe } from '@angular/common';
import { StoreService } from '../../services/store.service';
import { ActressService } from '../../services/actress.service';
import { Video } from '../../models/actress';
import { environment } from '../../../environments/environment';
import { VideoCard } from '../../shared/video-card/video-card';

@Component({
  imports: [BlobBanner, RouterLink, DatePipe, VideoCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  protected readonly articles = signal<Article[]>([]);
  protected readonly videos = signal<Video[]>([]);
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;
  private readonly blogService = inject(BlogService);
  private readonly storeService = inject(StoreService);
  private readonly actressService = inject(ActressService);

  ngOnInit() {
    this.articles.set(this.storeService.lastBlogArticles$.getValue());
    if (this.articles().length === 0) {
      this.getLastFourArticles();
    }

    this.videos.set(this.storeService.lastVideos$.getValue());
    if (this.videos().length === 0) {
      this.getLastVideos();
    }
  }

  private getLastFourArticles() {
    this.blogService
      .getArticles({ itemsPerPage: 4 })
      .pipe(map((response: CollectionResponse<Article>) => response.member))
      .subscribe({
        next: (data: Article[]) => {
          this.articles.set(data);
          this.storeService.lastBlogArticles$.next(data);
        },
      });
  }

  private getLastVideos() {
    this.actressService
      .getVideos({ itemsPerPage: 4 })
      .pipe(map((response: CollectionResponse<Video>) => response.member))
      .subscribe({
        next: (data: Video[]) => {
          this.videos.set(data);
          this.storeService.lastVideos$.next(data);
        },
      });
  }
}
