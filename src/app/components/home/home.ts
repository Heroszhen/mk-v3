import { Component, inject, OnInit, signal } from '@angular/core';
import { BlobBanner } from '../../shared/blob-banner/blob-banner';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { map } from 'rxjs';
import { Article, CollectionResponse } from '../../models/blog';
import { DatePipe } from '@angular/common';
import { StoreService } from '../../services/store.service';

@Component({
  imports: [BlobBanner, RouterLink, DatePipe],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  protected readonly articles = signal<Article[]>([]);
  private readonly blogService = inject(BlogService);
  private readonly storeService = inject(StoreService);

  ngOnInit() {
    this.articles.set(this.storeService.lastBloglogArticles$.getValue());
    if (this.articles().length === 0) this.getLastFourArticles();
  }

  private getLastFourArticles() {
    this.blogService
      .getArticles({ itemsPerPage: 4 })
      .pipe(map((response: CollectionResponse<Article>) => response.member))
      .subscribe({
        next: (data: Article[]) => {
          this.articles.set(data);
          this.storeService.lastBloglogArticles$.next(data);
        },
      });
  }
}
