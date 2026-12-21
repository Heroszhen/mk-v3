import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogService } from '../../../services/blog.service';
import { Article as BlogArticle } from '../../../models/blog';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-article',
  styleUrl: './article.scss',
  templateUrl: './article.html',
})
export class Article implements OnInit {
  protected readonly blogService = inject(BlogService);
  protected readonly article = signal<BlogArticle | null>(null);
  private readonly route = inject(ActivatedRoute);

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.blogService.getArticle(id).subscribe({
        next: (data: BlogArticle) => {
          this.article.set(data);
        },
      });
    }
  }
}
