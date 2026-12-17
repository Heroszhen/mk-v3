import { Component, inject, signal } from '@angular/core';
import { Article } from '../../../models/blog';
import { BlogService } from '../../../services/blog.service';

@Component({
  imports: [],
  selector: 'app-blog',
  styleUrl: './blog.scss',
  templateUrl: './blog.html',
})
export class Blog {
  protected readonly articles = signal<Article[]>([]);
  private readonly blogService = inject(BlogService);
}
