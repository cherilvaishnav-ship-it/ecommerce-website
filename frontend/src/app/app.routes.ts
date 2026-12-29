import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Cart } from './cart/cart';
import { ListOfOrder } from './list-of-order/list-of-order';

export const routes: Routes = [
    {
        path: '', component: Login
    },

    {
        path: 'home', component: Home
    },

    {
        path: 'dashboard', component: Dashboard
    },

    {
        path: 'cart', component: Cart
    },

    {
        path:'list-of-order',component:ListOfOrder
    }
];
