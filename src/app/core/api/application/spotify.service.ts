import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SpotifyRepository } from '../domain/spotify.repository';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
  constructor(private spotifyRepo: SpotifyRepository) {}

  searchAll(query: string, limit: number = 20): Observable<any> {
    return this.spotifyRepo.search(query, ['track', 'artist', 'album'], limit);
  }

  searchTracks(query: string, limit: number = 20): Observable<any> {
    return this.spotifyRepo.search(query, ['track'], limit);
  }

  getTrackById(id: string): Observable<any> {
    return this.spotifyRepo.getTrack(id);
  }
}