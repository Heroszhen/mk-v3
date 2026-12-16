import { Service } from '@angular/core';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { CollectionResponse } from '../models/blog';
import { Video } from '../models/actress';

@Service()
export class ActressService extends BaseService {
  getVideos(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<Video>> {
    return this.http.get<CollectionResponse<Video>>(this.baseUrl + '/videos', {
      ...this.refreshHttpOptions(),
      params,
    });
  }
}
