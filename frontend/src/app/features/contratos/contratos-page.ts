import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { catchError, map, of } from 'rxjs';
import { ContratoLista, ListaContratos, PrazoContrato } from './lista-contratos.model';
import { ListaContratosService } from './lista-contratos.service';

type Estado = { tipo: 'carregando' } | { tipo: 'erro' } | { tipo: 'ok'; lista: ListaContratos };

interface Secao {
  prazo: PrazoContrato;
  titulo: string;
  contratos: ContratoLista[];
}

const TITULOS_SECAO: Readonly<Record<PrazoContrato, string>> = {
  vigente: 'Prazo vigente',
  encerrado: 'Prazo encerrado - confirmar situação',
};

/** Lista de contratos de locação, igual ao PDF da Chaves Imobiliária. Somente leitura. */
@Component({
  selector: 'app-contratos-page',
  imports: [MatButtonModule, MatIconModule, MatToolbarModule],
  templateUrl: './contratos-page.html',
  styleUrl: './contratos-page.scss',
})
export class ContratosPage {
  private readonly snackBar = inject(MatSnackBar);

  protected readonly colunas = ['Pasta', 'Imóvel', 'Início', 'Fim', 'Locatários (como no contrato)', 'Observação'];

  private static readonly CARREGANDO: Estado = { tipo: 'carregando' };

  protected readonly estado = toSignal(
    inject(ListaContratosService)
      .carregar()
      .pipe(
        map((lista): Estado => ({ tipo: 'ok', lista })),
        catchError(() => of<Estado>({ tipo: 'erro' }))
      ),
    { initialValue: ContratosPage.CARREGANDO }
  );

  protected readonly lista = computed(() => {
    const estado = this.estado();
    return estado.tipo === 'ok' ? estado.lista : null;
  });

  protected readonly secoes = computed<Secao[]>(() => {
    const contratos = this.lista()?.contratos ?? [];
    return (['vigente', 'encerrado'] as const).map((prazo) => ({
      prazo,
      titulo: TITULOS_SECAO[prazo],
      contratos: contratos.filter((c) => c.prazo === prazo),
    }));
  });

  protected readonly resumo = computed(() => {
    const lista = this.lista();
    if (!lista) return '';
    const [vigentes, encerrados] = this.secoes().map((s) => s.contratos.length);
    return (
      `Situação em ${lista.situacaoEm} | ${lista.contratos.length} contratos: ` +
      `${vigentes} com prazo vigente e ${encerrados} com prazo encerrado | Proprietário: ${lista.proprietario}`
    );
  });

  protected async compartilhar(): Promise<void> {
    const url = location.href;
    const titulo = this.lista()?.titulo ?? 'Contratos de locação';
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: titulo, url });
      } catch {
        // Compartilhamento cancelado pela pessoa: nada a fazer.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      this.snackBar.open('Link copiado', 'OK', { duration: 3000 });
    } catch {
      this.snackBar.open('Não foi possível copiar o link.', 'OK', { duration: 3000 });
    }
  }
}
