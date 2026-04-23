import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { AboutPage } from './pages/about-page/about-page';
import { ContactPage } from './pages/contact-page/contact-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';
import { NewCountryPage } from './pages/new-country-page/new-country-page';
import { LoginPage } from './pages/login-page/login-page';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: 'login', component: LoginPage },
    { path: 'home', component: HomePage, canActivate: [authGuard] },
    { path: 'about', component: AboutPage },
    { path: 'contact', component: ContactPage },
    { path: 'new-country', component: NewCountryPage, canActivate: [authGuard] },
    { path: "", redirectTo: "home", pathMatch: 'full' },
    { path: "not-found", component: NotFoundPage },
    { path: '**', redirectTo: 'not-found', pathMatch: 'full' }
];
