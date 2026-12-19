import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ActressService } from '../../../services/actress.service';
import { Video as ActressVideo } from '../../../models/actress';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-video',
  styleUrl: './video.scss',
  templateUrl: './video.html',
})
export class Video implements OnInit {
  private readonly actressService = inject(ActressService);
  private readonly route = inject(ActivatedRoute);
  protected readonly video = signal<ActressVideo | null>(null);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.actressService.getVideo(id).subscribe({
        next: (data: ActressVideo) => {
          this.video.set(data);
        },
      });
    }
  }
}
