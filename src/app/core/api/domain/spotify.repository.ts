import { Observable } from "rxjs";

export abstract class SpotifyRepository {
  abstract search(query: string, types: string[], limit?: number): Observable<any>;
  abstract getTrack(id: string): Observable<any>;
}