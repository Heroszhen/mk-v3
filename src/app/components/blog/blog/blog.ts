import { Component, inject, OnInit, signal } from '@angular/core';
import { Article, CollectionResponse } from '../../../models/blog';
import { BlogService } from '../../../services/blog.service';
import { Paginator } from '../../../shared/paginator/paginator';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  imports: [Paginator, NgxPaginationModule, RouterLink, ReactiveFormsModule, DatePipe],
  selector: 'app-blog',
  styleUrl: './blog.scss',
  templateUrl: './blog.html',
})
export class Blog implements OnInit {
  articleSearchForm: FormGroup | null = null;
  protected readonly articles = signal<Article[]>([]);
  protected readonly page = signal(1);
  protected readonly totalItems = signal(0);
  protected readonly itemsPerPage = 6;
  private readonly blogService = inject(BlogService);
  private readonly fb = inject(FormBuilder);

  ngOnInit() {
    this.getArticles();

    // this.articleSearchForm = this.fb.group(
    //   {
    //     title: [null as string | null],
    //     categories: [[] as string[]],
    //     actress: [null as string | null],
    //     createdAt: ["desc" as "asc" | "desc"],
    //     needJasmine: [null as boolean | null],
    //     afterAt: [null as string | null],
    //     beforeAt: [null as string | null],
    //   },
    // );
  }

  getArticles() {
    this.blogService.getArticles({ page: this.page(), itemsPerPage: this.itemsPerPage }).subscribe({
      next: (data: CollectionResponse<Article>) => {
        this.articles.set(data.member);
        this.totalItems.set(data.totalItems);
      },
    });
  }

  protected onPageChange(page: number) {
    this.page.set(page);
    this.getArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
