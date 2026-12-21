import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ActressService } from '../../../services/actress.service';
import { Actress as ActressActress } from '../../../models/actress';

@Component({
  imports: [],
  selector: 'app-actress',
  styleUrl: './actress.scss',
  templateUrl: './actress.html',
})
export class Actress implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly actressService = inject(ActressService);
  readonly actress = signal<ActressActress | null>(null);

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.actressService.getActress(id).subscribe({
        next: (data: ActressActress) => {
          this.actress.set(data);
        },
      });
    }
  }
}
