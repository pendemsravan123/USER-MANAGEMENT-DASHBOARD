import { Routes } from '@angular/router';
import { DataManagement } from './components/data-management/data-management';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DataManagement },
  { path: '**', redirectTo: 'dashboard' } // Wildcard fallback
];