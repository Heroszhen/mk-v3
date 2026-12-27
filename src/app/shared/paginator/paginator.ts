import { Component, HostListener, output, signal } from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  imports: [NgxPaginationModule],
  selector: 'app-paginator',
  styleUrl: './paginator.scss',
  templateUrl: './paginator.html',
})
export class Paginator {
  readonly pageChange = output<number>();
  protected readonly maxSize = signal(this.computeMaxSize());

  @HostListener('window:resize')
  protected onResize(): void {
    this.maxSize.set(this.computeMaxSize());
  }

  protected range(last: number): number[] {
    return Array.from({ length: last }, (_, i) => i + 1);
  }

  private computeMaxSize(): number {
    const width = window.innerWidth;

    if (width < 450) {
      return 4;
    }
    if (450 <= width && width < 600) {
      return 6;
    }

    return 8;
  }
}
