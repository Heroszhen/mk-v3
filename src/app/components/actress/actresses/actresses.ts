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
import { Actress, ActressFilter } from '../../../models/actress';
import { ActressService } from '../../../services/actress.service';
import { environment } from '../../../../environments/environment';
import { debounceTime, distinctUntilChanged, finalize, map, Subscription } from 'rxjs';
import { CollectionResponse } from '../../../models/blog';
import { RouterLink } from '@angular/router';
import { Paginator } from '../../../shared/paginator/paginator';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StoreService } from '../../../services/store.service';

@Component({
  imports: [RouterLink, Paginator, NgxPaginationModule, ReactiveFormsModule],
  selector: 'app-actresses',
  styleUrl: './actresses.scss',
  templateUrl: './actresses.html',
})
export class Actresses implements OnInit {
  readonly actresses = signal<Actress[]>([]);
  private readonly actressService = inject(ActressService);
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 12;
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;
  private request?: Subscription;
  protected readonly tilts = [-2.5, 1.8, -1.2, 2.6, -1.8, 1.2, -2.2, 2.2, -1.5, 1.6];
  protected readonly shapes = [
    '58% 42% 47% 53% / 52% 46% 54% 48%',
    '45% 55% 60% 40% / 55% 40% 60% 45%',
    '62% 38% 44% 56% / 44% 58% 42% 56%',
    '50% 50% 38% 62% / 60% 44% 56% 40%',
    '40% 60% 55% 45% / 48% 52% 48% 52%',
  ];
  protected readonly tapes = ['#f6b8da', '#c9b2f8', '#f99c55', '#b79cf6'];
  protected readonly searchForm = inject(FormBuilder).nonNullable.group({
    name: '',
    country: '',
    sort: '',
  });
  protected readonly countries = signal<string[]>([]);
  private readonly destroyRef = inject(DestroyRef);
  private readonly storeService = inject(StoreService);
  private readonly injector = inject(Injector);
  private canSaveScrollTop: boolean = false;

  ngOnInit(): void {
    const searchFilter: ActressFilter | null = this.storeService.actressFilter$.getValue()[0];
    if (searchFilter !== null) {
      this.page.set(searchFilter.page);
      this.searchForm.patchValue({
        name: searchFilter.name,
        country: searchFilter.country,
        sort: searchFilter.sort,
      });
    }

    this.getActresses();
    this.getCountries();

    this.searchForm.valueChanges
      .pipe(debounceTime(600), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.page.set(1);
        this.getActresses();
      });
  }

  private getActresses() {
    this.request?.unsubscribe();
    this.storeService.loader2Message$.next(['Recherche en cours']);

    const { name, country, sort } = this.searchForm.getRawValue();
    const params: Record<string, string | number | string[]> = {
      'search[name]': name.trim(),
    };

    if (country !== '') {
      params['country'] = country.trim();
    }

    if (sort !== '') {
      params['order[name]'] = sort;
    }

    this.storeService.actressFilter$.next([
      { page: this.page(), ...this.searchForm.getRawValue() },
    ]);

    this.request = this.actressService
      .getActresses({ page: this.page(), itemsPerPage: this.itemsPerPage, ...params })
      .pipe(finalize(() => this.storeService.loader2Message$.next([null])))
      .subscribe({
        next: (data: CollectionResponse<Actress>) => {
          this.actresses.set(data.member);
          this.totalItems.set(data.totalItems);

          afterNextRender(
            () => {
              this.storeService.scrollToHeight('actresses');
              this.canSaveScrollTop = true;
            },
            { injector: this.injector },
          );
        },
      });
  }

  protected onPageChange(page: number) {
    this.page.set(page);
    this.getActresses();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private getCountries() {
    this.actressService
      .getActressesCountry()
      .pipe(map((response: CollectionResponse<string>) => response.member))
      .subscribe({
        next: (data: string[]) => {
          this.countries.set(data);
        },
      });
  }

  @HostListener('window:scroll')
  protected saveScroll() {
    if (this.canSaveScrollTop) {
      this.storeService.saveScrollTop('actresses', window.scrollY);
    }
  }
}
