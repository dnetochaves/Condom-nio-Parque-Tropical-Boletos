import { Routes } from '@angular/router';
import { BoletosPage } from './features/boletos/boletos-page';
import { contratoCarregadoGuard } from './features/checagem/contrato-carregado.guard';
import { DashboardPage } from './features/dashboard/dashboard-page';
import { DashboardOverviewPage } from './features/dashboard-overview/dashboard-overview-page';
import { LoginPage } from './features/login/login-page';
import { authGuard } from './features/login/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: '', redirectTo: 'boletos', pathMatch: 'full' },
  { path: 'boletos', component: BoletosPage, canActivate: [authGuard] },
  // Telas da Checagem carregadas sob demanda, para não pesar na abertura do app.
  {
    path: 'checagem',
    loadComponent: () => import('./features/checagem/checagem-page').then((m) => m.ChecagemPage),
    canActivate: [authGuard],
  },
  // Detalhe e resumo de um contrato: o endereço leva só o código (nunca dados pessoais).
  {
    path: 'checagem/:codigo',
    loadComponent: () =>
      import('./features/checagem/contrato-detalhe/contrato-detalhe-page').then((m) => m.ContratoDetalhePage),
    canActivate: [authGuard, contratoCarregadoGuard],
  },
  {
    path: 'checagem/:codigo/resumo',
    loadComponent: () =>
      import('./features/checagem/contrato-resumo/contrato-resumo-page').then((m) => m.ContratoResumoPage),
    canActivate: [authGuard, contratoCarregadoGuard],
  },
  { path: 'dashboard', component: DashboardOverviewPage, canActivate: [authGuard] },
  { path: 'financeiro', component: DashboardPage, canActivate: [authGuard] },
  // Direto para 'boletos': o router não encadeia o redirect '**' -> '' -> 'boletos'.
  { path: '**', redirectTo: 'boletos' },
];
