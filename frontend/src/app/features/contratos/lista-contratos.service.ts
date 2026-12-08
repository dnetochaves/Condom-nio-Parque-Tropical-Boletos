import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { ListaContratos } from './lista-contratos.model';

@Injectable({ providedIn: 'root' })
export class ListaContratosService {
  private readonly http = inject(HttpClient);

  private readonly lista$: Observable<ListaContratos> = this.http
    .get<ListaContratos>('data/lista-contratos.json')
    .pipe(shareReplay(1));

  carregar(): Observable<ListaContratos> {
    return this.lista$;
  }
}
