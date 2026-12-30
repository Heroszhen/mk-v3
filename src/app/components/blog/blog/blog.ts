import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  HostListener,
  inject,
  Injector,
  OnInit,
  signal,
} from '@angular/core';
import { Article, ArticleFilter, Category, CollectionResponse } from '../../../models/blog';
import { BlogService } from '../../../services/blog.service';
import { Paginator } from '../../../shared/paginator/paginator';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { debounceTime, distinctUntilChanged, finalize, map, Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StoreService } from '../../../services/store.service';

@Component({
  imports: [Paginator, NgxPaginationModule, RouterLink, ReactiveFormsModule, DatePipe],
  selector: 'app-blog',
  styleUrl: './blog.scss',
  templateUrl: './blog.html',
})
export class Blog implements OnInit {
  protected readonly articles = signal<Article[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 6;
  protected readonly blogService = inject(BlogService);
  protected readonly articleSearchForm = inject(FormBuilder).nonNullable.group({
    title: '',
    categories: [[] as string[]],
  });
  protected readonly destroyRef = inject(DestroyRef);
  protected readonly storeService = inject(StoreService);
  private request?: Subscription;
  private readonly injector = inject(Injector);
  private canSaveScrollTop: boolean = false;

  constructor() {
    effect(() => {
      this.setArticleFilter();
    });
  }

  ngOnInit() {
    const articleFilter: ArticleFilter | null = this.storeService.blogArticleFilter$.getValue()[0];
    if (articleFilter !== null) {
      this.page.set(articleFilter.page);
      this.articleSearchForm.patchValue({
        title: articleFilter.title,
        categories: articleFilter.categories,
      });
    }

    this.getArticles();
    this.getCategories();

    this.articleSearchForm.valueChanges
      .pipe(debounceTime(700), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.page.set(1);
        this.setArticleFilter();
        this.getArticles();
      });
  }

  private setArticleFilter() {
    this.storeService.blogArticleFilter$.next([
      { page: this.page(), ...this.articleSearchForm.getRawValue() },
    ]);
  }

  private getArticles() {
    this.request?.unsubscribe();
    this.storeService.loader2Message$.next(['Recherche en cours']);

    const { title, categories } = this.articleSearchForm.getRawValue();
    const params: Record<string, string | number | string[]> = {
      'search[title]': title.trim(),
    };

    if (categories.length > 0) {
      params['categories[]'] = categories;
    }

    this.request = this.blogService
      .getArticles({ page: this.page(), itemsPerPage: this.itemsPerPage, ...params })
      .pipe(finalize(() => this.storeService.loader2Message$.next([null])))
      .subscribe({
        next: (data: CollectionResponse<Article>) => {
          this.articles.set(data.member);
          this.totalItems.set(data.totalItems);

          afterNextRender(
            () => {
              this.storeService.scrollToHeight('blog');
              this.canSaveScrollTop = true;
            },
            { injector: this.injector },
          );
        },
      });
  }

  protected onPageChange(page: number) {
    this.page.set(page);
    this.getArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private getCategories() {
    this.blogService
      .getCategories()
      .pipe(map((response: CollectionResponse<Category>) => response.member))
      .subscribe({
        next: (data: Category[]) => {
          this.categories.set(data);
        },
      });
  }

  protected toggleCategory(id: string) {
    const control = this.articleSearchForm.controls.categories;
    const selected = control.value;

    control.setValue(selected.includes(id) ? selected.filter((c) => c !== id) : [...selected, id]);
  }

  protected isSelected(id: string): boolean {
    return this.articleSearchForm.controls.categories.value.includes(id);
  }

  @HostListener('window:scroll')
  protected saveScroll() {
    if (this.canSaveScrollTop) {
      this.storeService.saveScrollTop('blog', window.scrollY);
    }
  }
}
