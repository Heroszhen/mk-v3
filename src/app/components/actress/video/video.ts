import {
  AfterViewInit,
  Component,
  effect,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ActressService } from '../../../services/actress.service';
import { Video as ActressVideo, CreatedVideoComment, VideoComment } from '../../../models/actress';
import { DatePipe } from '@angular/common';
import { environment } from '../../../../environments/environment';
import { VideoPlayer } from '../../../shared/video-player/video-player';
import { StoreService } from '../../../services/store.service';
import { finalize } from 'rxjs';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [RouterLink, DatePipe, VideoPlayer, ReactiveFormsModule],
  selector: 'app-video',
  styleUrl: './video.scss',
  templateUrl: './video.html',
})
export class Video implements OnInit, AfterViewInit {
  private readonly actressService = inject(ActressService);
  private readonly route = inject(ActivatedRoute);
  protected readonly video = signal<ActressVideo | null>(null);
  protected readonly s3EndPoint = `${environment.s3Url}/${environment.s3Root}/`;
  private readonly videoContainer = viewChild<ElementRef<HTMLDivElement>>('video_container');
  protected readonly videoContainerWidth = signal<number | null>(null);
  protected readonly videoTypeExterne = 'extern';
  private readonly storeService = inject(StoreService);
  private id?: string;
  protected readonly commentForm = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.maxLength(50)]],
    message: ['', [Validators.required, Validators.maxLength(500)]],
  });
  protected readonly user = toSignal(this.storeService.user$, {
    requireSync: true,
  });
  protected readonly comments = signal<VideoComment[]>([]);

  constructor() {
    effect(() => {
      const name = this.commentForm.controls.name;
      if (this.user()[0] === null) {
        name.addValidators(Validators.required);
      } else {
        name.removeValidators(Validators.required);
      }
      name.updateValueAndValidity();
    });
  }

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      this.id = id;
      this.getVideo();
    }
  }

  getVideo() {
    if (!this.id) {
      return;
    }

    this.video.set(null);
    this.storeService.loaderMessage$.next(['Chargement en cours']);

    this.actressService
      .getVideo(this.id)
      .pipe(finalize(() => this.storeService.loaderMessage$.next([null])))
      .subscribe({
        next: (data: ActressVideo) => {
          this.video.set(data);
        },
      });
  }

  ngAfterViewInit(): void {
    this.videoContainerWidth.set(this.videoContainer()?.nativeElement.clientWidth ?? null);
  }

  protected async copyUrl(): Promise<void> {
    try {
      await navigator.clipboard.writeText(window.location.href);
      this.storeService.loader2Message$.next(['URL copiée']);
      setTimeout(() => this.storeService.loader2Message$.next([null]), 1000);
    } catch {
      // refused
    }
  }

  saveComment() {
    const video = this.video();
    if (video === null) {
      return;
    }

    const user = this.user()[0];
    const { name, message } = this.commentForm.getRawValue();

    const data: CreatedVideoComment = {
      name: name === '' ? null : name,
      message: message,
      video: video['@id'],
      user: user === null ? null : `/api/users/${user.id}`,
    };

    this.actressService.sendVideoComment(data).subscribe({
      next: (data: VideoComment) => {
        this.comments.set([data, ...this.comments()]);
        this.commentForm.controls.message.reset();
      },
    });
  }
}
