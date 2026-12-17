import { Component, output } from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  imports: [NgxPaginationModule],
  selector: 'app-paginator',
  styleUrl: './paginator.scss',
  templateUrl: './paginator.html',
})
export class Paginator {
  readonly pageChange = output<number>();

  protected range(last: number): number[] {
    return Array.from({ length: last }, (_, i) => i + 1);
  }
}
