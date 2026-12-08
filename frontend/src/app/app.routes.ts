import { Routes } from '@angular/router';
import { BoletosPage } from './features/boletos/boletos-page';
import { ChecagemPage } from './features/checagem/checagem-page';
import { DashboardPage } from './features/dashboard/dashboard-page';
import { DashboardOverviewPage } from './features/dashboard-overview/dashboard-overview-page';
import { LoginPage } from './features/login/login-page';
import { authGuard } from './features/login/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: '', redirectTo: 'boletos', pathMatch: 'full' },
  { path: 'boletos', component: BoletosPage, canActivate: [authGuard] },
  { path: 'checagem', component: ChecagemPage, canActivate: [authGuard] },
  { path: 'dashboard', component: DashboardOverviewPage, canActivate: [authGuard] },
  { path: 'financeiro', component: DashboardPage, canActivate: [authGuard] },
  // Direto para 'boletos': o router não encadeia o redirect '**' -> '' -> 'boletos'.
  { path: '**', redirectTo: 'boletos' },
];
