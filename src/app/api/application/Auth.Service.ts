import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthRepository } from '../domain/Auth.repository';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private authRepo: AuthRepository) {}

  getAccessToken(): Observable<string> {
    return this.authRepo.getToken();
  }

  logout(): void {
    this.authRepo.clearToken();
  }
}