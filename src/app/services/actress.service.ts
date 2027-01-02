import { inject, Service } from '@angular/core';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { CollectionResponse } from '../models/blog';
import {
  Actress,
  ActressDetail,
  ActressPhoto,
  Category,
  CreatedVideoComment,
  Video,
  VideoComment,
} from '../models/actress';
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

  getVideo(videoId: string): Observable<Video> {
    return this.http.get<Video>(this.baseUrl + '/videos/' + videoId, this.refreshHttpOptions());
  }

  getActressesName(): Observable<CollectionResponse<Actress>> {
    return this.http.get<CollectionResponse<Actress>>(
      this.baseUrl + '/actresses/name',
      this.refreshHttpOptions(),
    );
  }

  getCategories(): Observable<CollectionResponse<Category>> {
    return this.http.get<CollectionResponse<Category>>(
      this.baseUrl + '/categories',
      this.refreshHttpOptions(),
    );
  }

  getActresses(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<Actress>> {
    return this.http.get<CollectionResponse<Actress>>(this.baseUrl + '/actresses/list', {
      ...this.refreshHttpOptions(),
      params,
    });
  }

  getActressesCountry(): Observable<CollectionResponse<string>> {
    return this.http.get<CollectionResponse<string>>(
      this.baseUrl + '/actresses/country',
      this.refreshHttpOptions(),
    );
  }

  getActress(actressId: string): Observable<ActressDetail> {
    return this.http.get<ActressDetail>(
      this.baseUrl + '/actresses/' + actressId,
      this.refreshHttpOptions(),
    );
  }

  getActressPhotos(
    params: Record<string, string | boolean | string[] | number> = {},
  ): Observable<CollectionResponse<ActressPhoto>> {
    const route = (this.storeService.isAdmin() ? '/admin' : '') + '/actress_photos';

    return this.http.get<CollectionResponse<ActressPhoto>>(this.baseUrl + route, {
      ...this.refreshHttpOptions(),
      params,
    });
  }

  sendVideoComment(data: CreatedVideoComment): Observable<VideoComment> {
    return this.http.post<VideoComment>(
      this.baseUrl + '/video_comments',
      data,
      this.refreshHttpOptions(),
    );
  }
}
