import { Component, inject, OnInit, signal } from '@angular/core';
import { Article, CollectionResponse } from '../../../models/blog';
import { BlogService } from '../../../services/blog.service';
import { Paginator } from '../../../shared/paginator/paginator';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  imports: [Paginator, NgxPaginationModule],
  selector: 'app-blog',
  styleUrl: './blog.scss',
  templateUrl: './blog.html',
})
export class Blog implements OnInit {
  protected readonly articles = signal<Article[]>([]);
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 6;
  private readonly blogService = inject(BlogService);

  ngOnInit() {
    this.getArticles();
  }

  getArticles() {
    this.blogService.getArticles({ page: this.page(), itemsPerPage: this.itemsPerPage }).subscribe({
      next: (data: CollectionResponse<Article>) => {
        this.articles.set(data.member);
        this.totalItems.set(data.totalItems);
      },
    });
  }

  protected onPageChange(page: number) {
    this.page.set(page);
    this.getArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
