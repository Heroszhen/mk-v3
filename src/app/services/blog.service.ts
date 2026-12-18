import { Service } from '@angular/core';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { Article, Category, CollectionResponse } from '../models/blog';

@Service()
export class BlogService extends BaseService {
  private readonly baseRoute = this.baseUrl + '/blog';

  getArticles(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<Article>> {
    return this.http.get<CollectionResponse<Article>>(this.baseRoute + '/articles', {
      ...this.refreshHttpOptions(),
      params,
    });
  }

  getCategories(): Observable<CollectionResponse<Category>> {
    return this.http.get<CollectionResponse<Category>>(
      this.baseRoute + '/categories',
      this.refreshHttpOptions(),
    );
  }

  getArticle(id: string): Observable<Article> {
    return this.http.get<Article>(
      this.baseRoute + '/articles/' + id,
      this.refreshHttpOptions(),
    );
  }
}
