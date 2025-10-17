import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
    children: [
      { 
        path: 'rules',
        loadComponent: () => import('./home/rules/rules.component').then(m => m.RulesComponent)
      },
      // {
      //   path: 'game',
      //   loadComponent: () => import('./home/boardgame/boardgame.component').then(m => m.BoardgameComponent)
      // },
      { 
        path: 'about',
        loadComponent: () => import('./home/about/about.component').then(m => m.AboutComponent)
      },
    ]
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'account',
    loadComponent: () => import('./account/account.page').then( m => m.AccountPage),
    children: [
      {
        path:'sign-in',
        loadComponent: () => import('./account/signin/signin.component').then( m => m.SigninComponent)
      
      },
      {
        path:'sign-up',
        loadComponent: () => import('./account/signup/signup.component').then( m => m.SignupComponent)
      }
    ]
  },
  {
    path: 'game',
    loadComponent: () => import('./game/game.page').then( m => m.GamePage)
  },
];
