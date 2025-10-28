import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SpotifyRepository } from '../domain/spotify.repository';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class SpotifyHttpRepository extends SpotifyRepository {
  private config = API_CONFIG.spotify;

  constructor(private http: HttpClient) {
    super();
  }

  search(query: string, types: string[], limit: number = 20): Observable<any> {
    const params = new HttpParams()
      .set('q', query)
      .set('type', types.join(','))
      .set('limit', limit.toString())
      .set('market', this.config.market);

    return this.http.get(`${this.config.apiUrl}/search`, { params });
  }

  getTrack(id: string): Observable<any> {
    return this.http.get(`${this.config.apiUrl}/tracks/${id}`);
  }
}