import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { PublicLayout } from './layouts/public-layout/public-layout';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [{ path: '', title: 'Travel Agency', loadComponent: () => import('./pages/public-home/public-home').then((m) => m.PublicHome) }],
  },
  { path: 'admin', component: AdminLayout, title: 'Admin | Travel Agency' },
  { path: '**', redirectTo: '' },
];
