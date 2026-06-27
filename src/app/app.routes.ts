import { Routes } from '@angular/router';
import { UserList} from './components/user-list/user-list';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: UserList },
  { path: '**', redirectTo: 'dashboard' } // Wildcard fallback
];