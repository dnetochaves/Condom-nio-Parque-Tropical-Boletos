import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, from, map, of, switchMap } from 'rxjs';
import { AcessoService } from './acesso.service';

export const authGuard: CanActivateFn = () => {
  const acessoService = inject(AcessoService);
  const router = inject(Router);

  return acessoService.carregar().pipe(
    switchMap((acesso) => from(acessoService.sessaoValida(acesso))),
    map((valida) => (valida ? true : router.createUrlTree(['/login']))),
    catchError(() => of(router.createUrlTree(['/login'])))
  );
};
