import { Routes } from '@angular/router';
import { ShellComponent } from './core/layout/shell/shell.component';

const placeholder = () =>
  import('./shared/components/placeholder-page/placeholder-page.component').then(
    (m) => m.PlaceholderPageComponent,
  );

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(
            (module) => module.DashboardComponent,
          ),
      },
      { path: 'intelligence', title: 'Intelligence', loadComponent: placeholder },
      { path: 'nodes', title: 'Nodes', loadComponent: placeholder },
      { path: 'credentials', title: 'Credentials', loadComponent: placeholder },
      { path: 'vulnerabilities', title: 'Vulnerabilities', loadComponent: placeholder },
      { path: 'paths', title: 'Paths', loadComponent: placeholder },
      { path: 'files', title: 'Files', loadComponent: placeholder },
      { path: 'settings', title: 'Settings', loadComponent: placeholder },
    ],
  },
  { path: '**', redirectTo: '' },
];
