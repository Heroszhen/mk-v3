import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Article } from '../models/blog';

@Service()
export class StoreService {
  readonly lastBloglogArticles$ = new BehaviorSubject<Article[]>([]);
}
