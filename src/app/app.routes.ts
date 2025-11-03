import { Routes } from '@angular/router';
import { Login } from './login/login';
import { MainContent } from './main-content/main-content';
import { ErrorPage } from './error-page/error-page';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    { path: '', component: Login },
    { path: 'main', component: MainContent, canActivate: [authGuard] },
    { path: 'error', component: ErrorPage }
];
