import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Article, ArticleFilter, User, UserRole } from '../models/blog';
import { ActressFilter, Video, VideoFilter } from '../models/actress';

@Service()
export class StoreService {
  readonly lastBlogArticles$ = new BehaviorSubject<Article[]>([]);
  readonly lastVideos$ = new BehaviorSubject<Video[]>([]);
  readonly user$ = new BehaviorSubject<[User | null]>([null]);
  readonly loaderMessage$ = new BehaviorSubject<[string | null]>([null]);
  readonly blogArticleFilter$ = new BehaviorSubject<[ArticleFilter | null]>([null]);
  readonly videoFilter$ = new BehaviorSubject<[VideoFilter | null]>([null]);
  readonly actressFilter$ = new BehaviorSubject<[ActressFilter | null]>([null]);
  readonly loader2Message$ = new BehaviorSubject<[string | null]>([null]);

  private readonly scrollTopKey = 'scroll_top';

  isAdmin(): boolean {
    const user = this.user$.getValue()[0];

    return !!user?.roles.includes(UserRole.ADMIN);
  }

  saveScrollTop(page: string, scrollTop: number) {
    try {
      const store = localStorage.getItem(this.scrollTopKey);
      let json: Record<string, number> = {};
      if (store) {
        json = JSON.parse(store);
      }

      localStorage.setItem(this.scrollTopKey, JSON.stringify({ ...json, [page]: scrollTop }));
    } catch {
      // invalid data
    }
  }

  scrollToHeight(page: string) {
    try {
      const store = localStorage.getItem(this.scrollTopKey);
      let json: Record<string, number> = {};
      if (store) {
        json = JSON.parse(store);
      }

      const scrollTop: number | undefined = json[page];
      if (scrollTop !== undefined) {
        window.scrollTo({ top: scrollTop });
      }
    } catch {
      // invalid data
    }
  }
}
