import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-results-presentational',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-results-presentational.html',
  styleUrl: './search-results-presentational.css'
})
export class SearchResultsPresentationalComponent {
  @Input() query: string = '';
  @Input() tracks: any[] = [];
  @Input() albums: any[] = [];
  @Input() artists: any[] = [];
  @Input() loading: boolean = false;

  @Output() onSearch = new EventEmitter<string>();
  @Output() onTrackClick = new EventEmitter<string>();

  searchInput: string = '';

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchInput = value;
    if (value.trim()) {
      this.onSearch.emit(value);
    }
  }

  onCardTrackClick(trackId: string): void {
    this.onTrackClick.emit(trackId);
  }

  getArtistNames(artists: any[]): string {
    return artists?.map(a => a.name).join(', ') || 'Artista desconocido';
  }

  getImageUrl(images: any[]): string {
    return images?.[0]?.url || 'assets/placeholder.png';
  }

  getFollowerCount(followers: any): string {
    return new Intl.NumberFormat('es-ES').format(followers?.total || 0);
  }
}