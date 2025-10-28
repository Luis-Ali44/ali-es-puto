import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PlayerPresentationalComponent } from '../../dumbs/player-presentational/player-presentational';
import { SpotifyService } from '../../api/application/spotify.service';
@Component({
  selector: 'app-player-container',
  imports: [PlayerPresentationalComponent],
  template: `
    <app-player-presentational
      [track]="track()"
      [isPlaying]="isPlaying()"
      [progress]="progress()"
      [queue]="queue()"
      [currentQueueIndex]="currentQueueIndex()"
      (onPlayPause)="handlePlayPause()"
      (onNext)="handleNext()"
      (onPrevious)="handlePrevious()"
      (onProgressChange)="handleProgressChange($event)"
      (onQueueSelect)="handleQueueSelect($event)"
      (onBack)="handleBack()"
    ></app-player-presentational>
  `,
  styles: []
})
export class PlayerContainerComponent implements OnInit {
  track = signal<any>(null);
  isPlaying = signal(false);
  progress = signal(0);
  queue = signal<any[]>([]);
  currentQueueIndex = signal(0);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private spotify: SpotifyService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const trackId = params['id'];
      this.loadTrack(trackId);
    });
  }

  loadTrack(trackId: string): void {
    this.spotify.getTrackById(trackId).subscribe({
      next: (data) => {
        this.track.set(data);
        this.addToQueue(data);
      },
      error: (err) => {
        console.error('Error cargando canción:', err);
        this.router.navigate(['/search']);
      }
    });
  }

  addToQueue(track: any): void {
    const currentQueue = this.queue();
    if (!currentQueue.find(t => t.id === track.id)) {
      this.queue.set([track, ...currentQueue].slice(0, 20));
    }
  }

  handlePlayPause(): void {
    this.isPlaying.update(state => !state);
  }

  handleNext(): void {
    const index = this.currentQueueIndex();
    if (index < this.queue().length - 1) {
      this.currentQueueIndex.set(index + 1);
      this.track.set(this.queue()[index + 1]);
      this.progress.set(0);
    }
  }

  handlePrevious(): void {
    const index = this.currentQueueIndex();
    if (index > 0) {
      this.currentQueueIndex.set(index - 1);
      this.track.set(this.queue()[index - 1]);
      this.progress.set(0);
    }
  }

  handleProgressChange(newProgress: number): void {
    this.progress.set(newProgress);
  }

  handleQueueSelect(index: number): void {
    this.currentQueueIndex.set(index);
    this.track.set(this.queue()[index]);
    this.progress.set(0);
  }

  handleBack(): void {
    this.router.navigate(['/search']);
  }
}