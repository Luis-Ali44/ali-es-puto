import { Observable } from 'rxjs';

export abstract class AuthRepository {
  abstract getToken(): Observable<string>;
  abstract clearToken(): void;
}