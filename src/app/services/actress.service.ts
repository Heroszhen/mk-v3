import { inject, Service } from '@angular/core';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { CollectionResponse } from '../models/blog';
import { Video } from '../models/actress';
import { StoreService } from './store.service';

@Service()
export class ActressService extends BaseService {
  private readonly storeService = inject(StoreService);

  getVideos(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<Video>> {

    const route = (this.storeService.isAdmin() ? '/admin' : '') + '/videos';
    console.log(this.storeService.isAdmin(), route)
    return this.http.get<CollectionResponse<Video>>(this.baseUrl + route, {
      ...this.refreshHttpOptions(),
      params,
    });
  }
}
