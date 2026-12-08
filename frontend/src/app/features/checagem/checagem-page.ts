import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { Contrato, StatusPrazo } from './contratos.model';
import { ContratosValidacaoService } from './contratos-validacao.service';
import { DownloadService } from './download.service';
import {
  contarAlertas,
  FiltroAndamento,
  FILTROS_PADRAO,
  FiltrosLista,
  filtrarContratos,
  nomesLocatarios,
  ordenarContratos,
  ROTULOS_STATUS_PRAZO,
  valorCampo,
} from './lista-contratos';

export const ERRO_LEITURA = 'Não foi possível ler o arquivo escolhido.';

@Component({
  selector: 'app-checagem-page',
  imports: [
    NgTemplateOutlet,
    RouterLink,
    MatButtonModule,
    MatButtonToggleModule,
    MatCardModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressBarModule,
    MatSelectModule,
    MatToolbarModule,
  ],
  templateUrl: './checagem-page.html',
  styleUrl: './checagem-page.scss',
})
export class ChecagemPage {
  protected readonly validacao = inject(ContratosValidacaoService);
  private readonly download = inject(DownloadService);

  protected readonly erro = signal<string | null>(null);
  protected readonly confirmandoApagar = signal(false);
  protected readonly dadosApagados = signal(false);
  protected readonly filtros = signal<FiltrosLista>(FILTROS_PADRAO);

  protected readonly situacoes = Object.entries(ROTULOS_STATUS_PRAZO) as [StatusPrazo, string][];
  protected readonly rotulosPrazo = ROTULOS_STATUS_PRAZO;

  protected readonly contratosOrdenados = computed(() => ordenarContratos(this.validacao.contratos()));
  protected readonly contratosVisiveis = computed(() =>
    filtrarContratos(this.contratosOrdenados(), this.filtros(), (codigo) => this.validacao.concluido(codigo))
  );
  protected readonly totalConcluidos = computed(
    () => this.validacao.contratos().filter((c) => this.validacao.concluido(c.codigo)).length
  );

  protected readonly nomesLocatarios = nomesLocatarios;
  protected readonly contarAlertas = contarAlertas;
  protected readonly valorCampo = valorCampo;

  protected async abrirArquivo(evento: Event): Promise<void> {
    const campo = evento.target as HTMLInputElement;
    const arquivo = campo.files?.[0];
    campo.value = '';
    if (!arquivo) return;
    let texto: string;
    try {
      texto = await arquivo.text();
    } catch {
      this.erro.set(ERRO_LEITURA);
      return;
    }
    this.erro.set(this.validacao.abrirArquivo(texto));
    this.dadosApagados.set(false);
    this.filtros.set(FILTROS_PADRAO);
  }

  protected trocarArquivo(): void {
    this.validacao.fecharArquivo();
    this.erro.set(null);
  }

  protected apagarDados(): void {
    this.validacao.apagarDadosDoAparelho();
    this.confirmandoApagar.set(false);
    this.dadosApagados.set(true);
  }

  protected filtrar(alteracao: Partial<FiltrosLista>): void {
    this.filtros.update((atual) => ({ ...atual, ...alteracao }));
  }

  protected definirAndamento(valor: FiltroAndamento): void {
    this.filtrar({ andamento: valor });
  }

  protected progresso(contrato: Contrato): { marcados: number; total: number; concluido: boolean; pct: number } {
    const resumo = this.validacao.resumo(contrato.codigo);
    return {
      marcados: resumo.marcados,
      total: resumo.total,
      concluido: resumo.concluido,
      pct: resumo.total ? Math.round((resumo.marcados / resumo.total) * 100) : 0,
    };
  }

  protected exportarTudoJson(): void {
    this.download.baixar(
      'validacoes.json',
      JSON.stringify(this.validacao.todasValidacoes(), null, 2),
      'application/json;charset=utf-8'
    );
  }

  protected exportarTudoPlanilha(): void {
    this.download.baixar('correcoes.csv', this.validacao.csv(), 'text/csv;charset=utf-8');
  }
}
