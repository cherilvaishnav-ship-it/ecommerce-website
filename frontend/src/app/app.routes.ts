import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Add } from './add/add';
import { ListOfOrder } from './list-of-order/list-of-order';
import { Cart } from './cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'home', component: Home },
  { path: 'dashboard', component: Dashboard },
  { path: 'add', component: Add },
  { path: 'list-of-order', component: ListOfOrder },
  { path: 'cart', component: Cart },
];