import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ListaContratos } from './lista-contratos.model';

/** Endereço da página pública da lista de Contratos (sem login). */
export const CAMINHO_PUBLICO_CONTRATOS = '/publico/contratos';

interface RespostaPublicacao {
  publica: boolean;
}

/** Liga/desliga e lê a publicação da lista de Contratos no servidor. */
@Injectable({ providedIn: 'root' })
export class PublicacaoContratosService {
  private readonly http = inject(HttpClient);

  /** A publicação está ligada? (leitura aberta, não exige token) */
  estado(): Observable<boolean> {
    return this.http.get<RespostaPublicacao>('api/publicacao/contratos').pipe(map((r) => r.publica));
  }

  /** Liga ou desliga a publicação (exige o token da sessão). Devolve o novo estado. */
  definir(publica: boolean): Observable<boolean> {
    return this.http
      .put<RespostaPublicacao>('api/publicacao/contratos', { publica })
      .pipe(map((r) => r.publica));
  }

  /** A lista para a página pública; o servidor responde 404 quando a publicação está desligada. */
  listaPublica(): Observable<ListaContratos> {
    return this.http.get<ListaContratos>('api/publico/contratos');
  }
}
