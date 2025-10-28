import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-presentational',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './player-presentational.html',
  styleUrl: './player-presentational.css'
})
export class PlayerPresentationalComponent {
  @Input() track: any;
  @Input() isPlaying: boolean = false;
  @Input() progress: number = 0;
  @Input() queue: any[] = [];
  @Input() currentQueueIndex: number = 0;

  @Output() onPlayPause = new EventEmitter<void>();
  @Output() onNext = new EventEmitter<void>();
  @Output() onPrevious = new EventEmitter<void>();
  @Output() onProgressChange = new EventEmitter<number>();
  @Output() onQueueSelect = new EventEmitter<number>();
  @Output() onBack = new EventEmitter<void>();

  formatDuration(ms: number): string {
    if (!ms || ms < 0) return '0:00';
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  getCurrentTime(): string {
    if (!this.track) return '0:00';
    const totalMs = this.track.duration_ms || 0;
    const currentMs = (this.progress / 100) * totalMs;
    return this.formatDuration(currentMs);
  }

  getArtistNames(artists: any[]): string {
    return artists?.map(a => a.name).join(', ') || 'Artista desconocido';
  }

  getAlbumImage(): string {
    return this.track?.album?.images?.[0]?.url || '';
  }

  handleProgressChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.onProgressChange.emit(Number(value));
  }

  playPauseClick(): void {
    this.onPlayPause.emit();
  }

  nextClick(): void {
    this.onNext.emit();
  }

  previousClick(): void {
    this.onPrevious.emit();
  }

  backClick(): void {
    this.onBack.emit();
  }

  selectQueueItem(index: number): void {
    this.onQueueSelect.emit(index);
  }

  isCurrentTrack(index: number): boolean {
    return index === this.currentQueueIndex;
  }

  canPlayNext(): boolean {
    return this.queue.length > 0 && this.currentQueueIndex < this.queue.length - 1;
  }

  canPlayPrevious(): boolean {
    return this.currentQueueIndex > 0;
  }
}