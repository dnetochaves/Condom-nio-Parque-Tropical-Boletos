import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { catchError, map, of } from 'rxjs';
import { ListaContratosView } from './lista-contratos-view';
import { ListaContratos } from './lista-contratos.model';
import { ListaContratosService } from './lista-contratos.service';
import { CAMINHO_PUBLICO_CONTRATOS, PublicacaoContratosService } from './publicacao-contratos.service';

type Estado = { tipo: 'carregando' } | { tipo: 'erro' } | { tipo: 'ok'; lista: ListaContratos };

/** Lista de contratos de locação, igual ao PDF da Chaves Imobiliária. Somente leitura. */
@Component({
  selector: 'app-contratos-page',
  imports: [MatButtonModule, MatIconModule, MatSlideToggleModule, MatToolbarModule, ListaContratosView],
  templateUrl: './contratos-page.html',
  styleUrl: './contratos-page.scss',
})
export class ContratosPage {
  private readonly snackBar = inject(MatSnackBar);
  private readonly publicacao = inject(PublicacaoContratosService);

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

  /** A URL pública está ligada? `null` enquanto não se sabe (ou se o servidor não respondeu): o controle fica oculto. */
  protected readonly publica = toSignal(this.publicacao.estado().pipe(catchError(() => of(null))), {
    initialValue: null as boolean | null,
  });
  private readonly estadoPublica = signal<boolean | null | undefined>(undefined);
  protected readonly publicada = computed(() => this.estadoPublica() ?? this.publica());
  protected readonly alterando = signal(false);

  protected readonly urlPublica = computed(() => location.origin + CAMINHO_PUBLICO_CONTRATOS);

  protected alternar(evento: MatSlideToggleChange): void {
    const anterior = this.publicada() === true;
    this.alterando.set(true);
    this.publicacao.definir(evento.checked).subscribe({
      next: (ligada) => {
        this.estadoPublica.set(ligada);
        this.alterando.set(false);
        this.snackBar.open(ligada ? 'Lista publicada' : 'Lista despublicada', 'OK', { duration: 3000 });
      },
      error: () => {
        evento.source.checked = anterior;
        this.alterando.set(false);
        this.snackBar.open('Não foi possível alterar a publicação.', 'OK', { duration: 3000 });
      },
    });
  }

  protected async copiarLinkPublico(): Promise<void> {
    await this.copiar(this.urlPublica());
  }

  protected async compartilhar(): Promise<void> {
    const url = this.publicada() === true ? this.urlPublica() : location.href;
    const titulo = this.lista()?.titulo ?? 'Contratos de locação';
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: titulo, url });
      } catch {
        // Compartilhamento cancelado pela pessoa: nada a fazer.
      }
      return;
    }
    await this.copiar(url);
  }

  private async copiar(url: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      this.snackBar.open('Link copiado', 'OK', { duration: 3000 });
    } catch {
      this.snackBar.open('Não foi possível copiar o link.', 'OK', { duration: 3000 });
    }
  }
}
