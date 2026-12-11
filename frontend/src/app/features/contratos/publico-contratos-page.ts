import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';
import { ListaContratosView } from './lista-contratos-view';
import { ListaContratos } from './lista-contratos.model';
import { PublicacaoContratosService } from './publicacao-contratos.service';

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'indisponivel' }
  | { tipo: 'erro' }
  | { tipo: 'ok'; lista: ListaContratos };

/** Página pública da lista de Contratos: sem login, sem menu, somente leitura. */
@Component({
  selector: 'app-publico-contratos-page',
  imports: [ListaContratosView],
  templateUrl: './publico-contratos-page.html',
  styleUrl: './publico-contratos-page.scss',
})
export class PublicoContratosPage {
  private static readonly CARREGANDO: Estado = { tipo: 'carregando' };

  protected readonly estado = toSignal(
    inject(PublicacaoContratosService)
      .listaPublica()
      .pipe(
        map((lista): Estado => ({ tipo: 'ok', lista })),
        catchError((erro: unknown) =>
          of<Estado>({ tipo: erro instanceof HttpErrorResponse && erro.status === 404 ? 'indisponivel' : 'erro' })
        )
      ),
    { initialValue: PublicoContratosPage.CARREGANDO }
  );

  protected readonly lista = computed(() => {
    const estado = this.estado();
    return estado.tipo === 'ok' ? estado.lista : null;
  });
}
