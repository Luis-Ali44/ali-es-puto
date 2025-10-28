
import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SpotifyService } from '../../api/application/spotify.service';
import { SearchResultsPresentationalComponent } from '../../dumbs/search-results-presentational/search-results-presentational';

@Component({
  selector: 'app-search-results-container',
  imports: [SearchResultsPresentationalComponent],
  template: `
    <app-search-results-presentational
      [query]="query()"
      [tracks]="tracks()"
      [albums]="albums()"
      [artists]="artists()"
      [loading]="loading()"
      (onSearch)="handleSearch($event)"
      (onTrackClick)="handleTrackClick($event)"
    ></app-search-results-presentational>
  `,
  styles: []
})
export class SearchResultsContainerComponent {
  query = signal('');
  tracks = signal<any[]>([]);
  albums = signal<any[]>([]);
  artists = signal<any[]>([]);
  loading = signal(false);

  constructor(
    private spotify: SpotifyService,
    private router: Router
  ) {}

  handleSearch(searchQuery: string): void {
    this.query.set(searchQuery);
    this.loading.set(true);

    this.spotify.searchAll(searchQuery, 15).subscribe({
      next: (data) => {
        this.tracks.set(data.tracks?.items || []);
        this.albums.set(data.albums?.items || []);
        this.artists.set(data.artists?.items || []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error en búsqueda:', err);
        this.loading.set(false);
      }
    });
  }

  handleTrackClick(trackId: string): void {
    this.router.navigate(['/player', trackId]);
  }
}