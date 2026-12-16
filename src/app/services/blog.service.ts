import { Service } from '@angular/core';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { Article, CollectionResponse } from '../models/blog';

@Service()
export class BlogService extends BaseService {
  private readonly baseRoute = this.baseUrl + '/blog/articles';

  getArticles(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<Article>> {
    return this.http.get<CollectionResponse<Article>>(this.baseRoute, {
      ...this.refreshHttpOptions(),
      params,
    });
  }
}
