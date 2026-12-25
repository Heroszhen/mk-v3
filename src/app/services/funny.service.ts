import { Service } from '@angular/core';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { CollectionResponse } from '../models/blog';
import { Video } from '../models/funny';

@Service()
export class FunnyService extends BaseService {
  getVideos(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<Video>> {
    return this.http.get<CollectionResponse<Video>>(this.baseUrl + '/funny/movies', {
      ...this.refreshHttpOptions(),
      params,
    });
  }
}
