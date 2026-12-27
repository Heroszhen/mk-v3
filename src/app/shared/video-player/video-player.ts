import {
  Component,
  effect,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import { Video } from '../../models/actress';

@Component({
  selector: 'app-video-player',
  imports: [],
  templateUrl: './video-player.html',
  styleUrl: './video-player.scss',
})
export class VideoPlayer {
  readonly video = input.required<Video>();
  readonly maxWidth = input<number | null>(null);
  readonly fullScreen = input<boolean>(false);

  private readonly sanitizer = inject(DomSanitizer);
  private readonly iframeRef = viewChild<ElementRef<HTMLIFrameElement>>('iframe');
  private readonly loaded = signal(false);

  protected readonly playerUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    environment.frontServiceUrl + '/video-player',
  );

  constructor() {
    effect(() => {
      const iframe = this.iframeRef()?.nativeElement;
      const video = this.video();
      if (iframe && this.loaded()) {
        this.postVideo(iframe, video);
      }
    });
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    const iframe = this.iframeRef()?.nativeElement;
    if (!iframe || event.origin !== environment.frontServiceUrl) {
      return;
    }
    if (event.source !== iframe.contentWindow) {
      return;
    }

    if (event.data?.type === 'PLAYER_LOADED') {
      this.loaded.set(true);
      return;
    }

    if (event.data?.type === 'RESIZE') {
      const videoHeight = Math.round(event.data.payload.videoHeight);
      iframe.style.height = videoHeight + 'px';
      if (this.fullScreen()) {
        iframe.style.marginTop = Math.round((window.innerHeight - videoHeight) / 2) + 'px';
      }
    }
  }

  stop(): void {
    this.iframeRef()?.nativeElement.contentWindow?.postMessage(
      { type: 'STOP' },
      environment.frontServiceUrl,
    );
  }

  play(): void {
    const iframe = this.iframeRef()?.nativeElement;
    if (iframe && this.loaded()) {
      this.postVideo(iframe, this.video());
    }
  }

  private postVideo(iframe: HTMLIFrameElement, video: Video): void {
    const body = {
      type: 'READY',
      payload: {
        url: video.videoUrl,
        type: video.videoType,
        height: Math.round(window.innerHeight) - 10,
        maxWidth: this.maxWidth() ?? Math.round(window.innerWidth - 5),
        needFullHeight: this.fullScreen(),
      },
    };
    iframe.contentWindow?.postMessage(body, environment.frontServiceUrl);
  }
}
