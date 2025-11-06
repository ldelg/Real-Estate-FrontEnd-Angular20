import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('../app/components/home/home.component').then(
        (m) => m.HomeComponent
      ),
  },
  {
    path: 'favorited',
    loadComponent: () =>
      import('./components/favorited/favorited.component').then(
        (m) => m.FavoritedComponent
      ),
  },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
];
