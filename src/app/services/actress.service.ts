import { inject, Service } from '@angular/core';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { CollectionResponse } from '../models/blog';
import { Actress, Category, Video } from '../models/actress';
import { StoreService } from './store.service';

@Service()
export class ActressService extends BaseService {
  private readonly storeService = inject(StoreService);

  getVideos(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<Video>> {
    const route = (this.storeService.isAdmin() ? '/admin' : '') + '/videos';

    return this.http.get<CollectionResponse<Video>>(this.baseUrl + route, {
      ...this.refreshHttpOptions(),
      params,
    });
  }

  getActressesName(): Observable<CollectionResponse<Actress>> {
    return this.http.get<CollectionResponse<Actress>>(
      this.baseUrl + '/actresses/name',
      this.refreshHttpOptions(),
    );
  }

  getCategories(): Observable<CollectionResponse<Category>> {
    return this.http.get<CollectionResponse<Actress>>(
      this.baseUrl + '/categories',
      this.refreshHttpOptions(),
    );
  }
}
