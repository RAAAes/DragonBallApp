import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio', 
    pathMatch: 'full',
  },
  {
    path: 'inicio', 
    loadComponent: () => import('./pages/character-list/character-list.page').then( m => m.CharacterListPage)
  },
  {
    path: 'personaje/:id', 
    loadComponent: () => import('./pages/character-detail/character-detail.page').then( m => m.CharacterDetailPage)
  },
  {
    path: 'character-create',
    loadComponent: () => import('./pages/character-create/character-create.page').then( m => m.CharacterCreatePage)
  },
];