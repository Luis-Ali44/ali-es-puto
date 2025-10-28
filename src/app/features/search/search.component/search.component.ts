import { Component } from '@angular/core';
import { SpotifyService } from '../../../core/api/application/spotify.service';

@Component({
  selector: 'app-search',
  template: `
    <input (input)="onSearch($event)" placeholder="Search...">
    <div *ngIf="results">
      <div *ngFor="let track of results.tracks?.items">
        {{ track.name }}
      </div>
    </div>
  `
})
export class SearchComponent {
  results: any;

  constructor(private spotify: SpotifyService) {}

  onSearch(event: any): void {
    const query = event.target.value;
    
    this.spotify.searchAll(query, 10).subscribe({
      next: (data) => console.log(this.results = data),
      error: (err) => console.error(err)
    });
  }
}