import { Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
  },
  {
    path: 'members',
    loadComponent: () =>
      import('./components/members/members.component').then(
        (m) => m.MembersComponent
      ),
  },
  {
    path: 'point-of-sale',
    loadComponent: () =>
      import('./components/point-of-sale/point-of-sale.component').then(
        (m) => m.PointOfSaleComponent
      ),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./components/profile/profile.component').then(
        (m) => m.ProfileComponent
      ),
  },
];
