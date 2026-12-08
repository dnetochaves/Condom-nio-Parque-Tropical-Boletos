import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ContratosValidacaoService } from './contratos-validacao.service';

/**
 * Detalhe e resumo só abrem com o arquivo de contratos carregado nesta visita
 * (ele fica só em memória). Sem ele — ex.: depois de recarregar a página —,
 * volta para a Checagem, que pede o arquivo de novo.
 */
export const contratoCarregadoGuard: CanActivateFn = (route) => {
  const validacao = inject(ContratosValidacaoService);
  const codigo = route.paramMap.get('codigo') ?? '';
  return validacao.contrato(codigo) ? true : inject(Router).createUrlTree(['/checagem']);
};
