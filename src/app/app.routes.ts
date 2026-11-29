import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { Login } from './login/login';

export const routes: Routes = [
    {
        path:'',
        component:Login
    },
    {
        path:'login',
        loadComponent:()=>
            import('./login/login').then(m=>m.Login)
    },
    {
        path:'home',
        canActivate:[authGuard],
        loadComponent:()=>
            import('./home/home').then(m=>m.Home)
    },
    {
        path:'**',
        redirectTo:'login'
    }
];
