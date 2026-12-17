import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Article, User, UserRole } from '../models/blog';
import { Video } from '../models/actress';

@Service()
export class StoreService {
  readonly lastBlogArticles$ = new BehaviorSubject<Article[]>([]);
  readonly lastVideos$ = new BehaviorSubject<Video[]>([]);
  readonly user$ = new BehaviorSubject<[User | null]>([null]);
  readonly loaderMessage$ = new BehaviorSubject<[string | null]>([null]);

  isAdmin(): boolean {
    const user = this.user$.getValue()[0];

    return !!user?.roles.includes(UserRole.ADMIN);
  }
}
