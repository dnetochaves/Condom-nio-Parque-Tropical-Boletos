import { Routes } from '@angular/router';
import { BoletosPage } from './features/boletos/boletos-page';
import { DashboardPage } from './features/dashboard/dashboard-page';
import { DashboardOverviewPage } from './features/dashboard-overview/dashboard-overview-page';
import { LoginPage } from './features/login/login-page';
import { authGuard } from './features/login/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: '', redirectTo: 'boletos', pathMatch: 'full' },
  { path: 'boletos', component: BoletosPage, canActivate: [authGuard] },
  // Lista de contratos (igual ao PDF da Chaves Imobiliária), carregada sob demanda.
  {
    path: 'contratos',
    loadComponent: () => import('./features/contratos/contratos-page').then((m) => m.ContratosPage),
    canActivate: [authGuard],
  },
  // Lista de Contratos publicada por link (sem login); o servidor só entrega a lista se a publicação estiver ligada.
  {
    path: 'publico/contratos',
    loadComponent: () =>
      import('./features/contratos/publico-contratos-page').then((m) => m.PublicoContratosPage),
  },
  // A antiga Checagem (validação de contratos) foi substituída pela lista de Contratos.
  { path: 'checagem', redirectTo: 'contratos', pathMatch: 'full' },
  { path: 'checagem/**', redirectTo: 'contratos' },
  { path: 'dashboard', component: DashboardOverviewPage, canActivate: [authGuard] },
  { path: 'financeiro', component: DashboardPage, canActivate: [authGuard] },
  // Direto para 'boletos': o router não encadeia o redirect '**' -> '' -> 'boletos'.
  { path: '**', redirectTo: 'boletos' },
];
