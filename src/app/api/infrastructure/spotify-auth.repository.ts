import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { AuthRepository } from '../domain/Auth.repository';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class SpotifyAuthRepository extends AuthRepository {
  private config = API_CONFIG.spotify;
  private storageKeys = API_CONFIG.storage;

  constructor(private http: HttpClient) {
    super();
  }

  getToken(): Observable<string> {
    const token = localStorage.getItem(this.storageKeys.tokenKey);
    const expiry = localStorage.getItem(this.storageKeys.expiryKey);

    if (token && expiry && Date.now() < parseInt(expiry) - 60000) {
      return of(token);
    }

    return this.requestToken();
  }

  clearToken(): void {
    localStorage.removeItem(this.storageKeys.tokenKey);
    localStorage.removeItem(this.storageKeys.expiryKey);
  }

  private requestToken(): Observable<string> {
    const body = 'grant_type=client_credentials';
    const credentials = btoa(
      `${this.config.clientId}:${this.config.clientSecret}`
    );
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${credentials}`
    });

    return this.http.post<any>(this.config.authUrl, body, { headers }).pipe( 
      tap(res => {
        const expiry = Date.now() + (res.expires_in * 1000);
        localStorage.setItem(this.storageKeys.tokenKey, res.access_token);
        localStorage.setItem(this.storageKeys.expiryKey, expiry.toString());
      }), 
      map(res => res.access_token)
    );
  }
}