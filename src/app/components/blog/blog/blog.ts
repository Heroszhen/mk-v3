import { Component, inject, OnInit, signal } from '@angular/core';
import { Article, CollectionResponse } from '../../../models/blog';
import { BlogService } from '../../../services/blog.service';
import { map } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-blog',
  styleUrl: './blog.scss',
  templateUrl: './blog.html',
})
export class Blog implements OnInit {
  protected readonly articles = signal<Article[]>([]);
  private readonly blogService = inject(BlogService);
  protected page: number = 1;

  ngOnInit() {
    this.getArticles();
  }

  getArticles() {
    this.blogService
      .getArticles({ page: this.page, itemsPerPage: 6 })
      .pipe(map((response: CollectionResponse<Article>) => response.member))
      .subscribe({
        next: (data: Article[]) => {
          this.articles.set(data);
        },
      });
  }
}
