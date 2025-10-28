import { Routes } from '@angular/router';
import { PlayerContainerComponent } from './smarts/player-container/player-container';
import { SearchResultsContainerComponent } from './smarts/search-results-container/search-results-container';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'search',
    pathMatch: 'full'
  },
  {
    path: 'search',
    component: SearchResultsContainerComponent
  },
  {
    path: 'player/:id',
    component: PlayerContainerComponent
  },
  {
    path: '**',
    redirectTo: 'search'
  }
];