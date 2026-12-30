import {
  afterNextRender,
  Component,
  DestroyRef,
  HostListener,
  inject,
  Injector,
  OnInit,
  signal,
} from '@angular/core';
import { Actress, Category, Video, VideoFilter } from '../../../models/actress';
import { ActressService } from '../../../services/actress.service';
import { CollectionResponse, User, UserRole } from '../../../models/blog';
import { environment } from '../../../../environments/environment';
import { Paginator } from '../../../shared/paginator/paginator';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StoreService } from '../../../services/store.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, finalize, map, Subscription } from 'rxjs';
import { VideoCard } from '../../../shared/video-card/video-card';

@Component({
  imports: [Paginator, NgxPaginationModule, ReactiveFormsModule, VideoCard],
  selector: 'app-videos',
  styleUrl: './videos.scss',
  templateUrl: './videos.html',
})
export class Videos implements OnInit {
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 12;
  protected readonly videos = signal<Video[]>([]);
  protected readonly actressService = inject(ActressService);
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;
  protected readonly searchForm = inject(FormBuilder).nonNullable.group({
    title: '',
    actress: '',
    categories: [[] as string[]],
  });
  protected readonly actresses = signal<Actress[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly storeService = inject(StoreService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly isAdmin = signal<boolean>(false);
  private request?: Subscription;
  private readonly injector = inject(Injector);
  private canSaveScrollTop: boolean = false;

  ngOnInit() {
    const videoFilter: VideoFilter | null = this.storeService.videoFilter$.getValue()[0];
    if (videoFilter !== null) {
      this.page.set(videoFilter.page);
      this.searchForm.patchValue({
        title: videoFilter.title,
        actress: videoFilter.actress,
        categories: videoFilter.categories,
      });
    }

    this.getVideos();
    this.getActresses();

    this.storeService.user$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(async (data: (User | null)[]) => {
        if (data[0] !== null) {
          this.isAdmin.set(data[0].roles.includes(UserRole.ADMIN));
          if (this.isAdmin()) {
            this.getCategories();
          }
        }
      });

    this.searchForm.valueChanges
      .pipe(debounceTime(600), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.page.set(1);
        this.getVideos();
      });
  }

  private getVideos() {
    this.request?.unsubscribe();
    this.storeService.loader2Message$.next(['Recherche en cours']);

    const { title, actress, categories } = this.searchForm.getRawValue();
    const params: Record<string, string | number | string[]> = {
      'search[title]': title.trim(),
    };

    if (actress !== '') {
      params['search[actress.name]'] = actress;
    }

    if (categories.length > 0) {
      params['categoryIds[]'] = categories;
    }

    this.storeService.videoFilter$.next([{ page: this.page(), ...this.searchForm.getRawValue() }]);

    this.request = this.actressService
      .getVideos({ page: this.page(), itemsPerPage: this.itemsPerPage, ...params })
      .pipe(finalize(() => this.storeService.loader2Message$.next([null])))
      .subscribe({
        next: (data: CollectionResponse<Video>) => {
          this.videos.set(data.member);
          this.totalItems.set(data.totalItems);

          afterNextRender(
            () => {
              this.storeService.scrollToHeight('videos');
              this.canSaveScrollTop = true;
            },
            { injector: this.injector },
          );
        },
      });
  }

  private getActresses() {
    this.actressService
      .getActressesName()
      .pipe(map((response: CollectionResponse<Actress>) => response.member))
      .subscribe({
        next: (data: Actress[]) => {
          this.actresses.set(data);
        },
      });
  }

  private getCategories() {
    this.actressService
      .getCategories()
      .pipe(map((response: CollectionResponse<Category>) => response.member))
      .subscribe({
        next: (data: Category[]) => {
          this.categories.set(data);
        },
      });
  }

  protected onPageChange(page: number) {
    this.page.set(page);
    this.getVideos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected toggleCategory(id: string) {
    const control = this.searchForm.controls.categories;
    const selected = control.value;

    control.setValue(selected.includes(id) ? selected.filter((c) => c !== id) : [...selected, id]);
  }

  protected isSelected(id: string): boolean {
    return this.searchForm.controls.categories.value.includes(id);
  }

  @HostListener('window:scroll')
  protected saveScroll() {
    if (this.canSaveScrollTop) {
      this.storeService.saveScrollTop('videos', window.scrollY);
    }
  }
}
