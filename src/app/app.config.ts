import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AuthRepository } from './core/api/domain/auth.repository';
import { SpotifyRepository } from './core/api/domain/spotify.repository';

import { SpotifyAuthRepository } from './core/api/infrastructure/spotify-auth.repository';
import { SpotifyHttpRepository } from './core/api/infrastructure/spotify-http.repository';
import { AuthInterceptor } from './core/api/infrastructure/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    
    {
      provide: AuthRepository,
      useClass: SpotifyAuthRepository
    },
    {
      provide: SpotifyRepository,
      useClass: SpotifyHttpRepository
    }
  ]
};