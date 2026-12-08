import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ArquivoTipo, ItemValidavel, StatusItem } from '../contratos.model';
import { ContratosValidacaoService } from '../contratos-validacao.service';
import { ItemValidacao } from '../item-validacao/item-validacao';
import { mascararDocumentos } from '../mascara-documentos';
import { ROTULOS_STATUS_PRAZO } from '../lista-contratos';

export const ROTULOS_ARQUIVO_TIPO: Readonly<Record<ArquivoTipo, string>> = {
  pdf: 'PDF',
  docx_nao_assinado: 'Word não assinado',
  imagem_ocr: 'Imagem lida por OCR',
};

interface GrupoLocatario {
  indice: number;
  nome: string;
  itens: ItemValidavel[];
}

@Component({
  selector: 'app-contrato-detalhe-page',
  imports: [
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatExpansionModule,
    MatIconModule,
    MatProgressBarModule,
    MatToolbarModule,
    ItemValidacao,
  ],
  templateUrl: './contrato-detalhe-page.html',
  styleUrl: './contrato-detalhe-page.scss',
})
export class ContratoDetalhePage {
  private readonly validacao = inject(ContratosValidacaoService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly codigo = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('codigo') ?? '')), {
    initialValue: '',
  });
  protected readonly contrato = computed(() => this.validacao.contrato(this.codigo()));
  protected readonly itens = computed(() => this.validacao.itens(this.codigo()));
  protected readonly rascunho = computed(() => this.validacao.rascunho(this.codigo()));
  protected readonly resumo = computed(() => this.validacao.resumo(this.codigo()));
  protected readonly progresso = computed(() => {
    const r = this.resumo();
    return r.total ? Math.round((r.marcados / r.total) * 100) : 0;
  });

  protected readonly camposContrato = computed(() =>
    this.itens().filter((i) => i.escopo === 'contrato' && i.campo !== 'qualificacao')
  );
  protected readonly qualificacao = computed(() => this.itens().find((i) => i.chave === 'contrato:qualificacao'));
  protected readonly locatarios = computed<GrupoLocatario[]>(() =>
    (this.contrato()?.locatarios ?? []).map((locatario, indice) => ({
      indice,
      nome: locatario.nome,
      itens: this.itens().filter((i) => i.escopo === 'locatario' && i.locatarioIndice === indice),
    }))
  );
  protected readonly alertasGerais = computed(() => this.contrato()?.alertas_gerais ?? []);
  protected readonly reaberto = computed(() => this.validacao.contratosReabertos().has(this.codigo()));

  protected readonly rotuloArquivoTipo = computed(() => {
    const tipo = this.contrato()?.arquivo_tipo;
    return tipo ? ROTULOS_ARQUIVO_TIPO[tipo] : null;
  });
  protected readonly rotuloPrazo = computed(() => {
    const status = this.contrato()?.status_prazo;
    return status ? ROTULOS_STATUS_PRAZO[status] : '';
  });

  protected readonly mascarar = mascararDocumentos;

  protected marcar(chave: string, status: StatusItem): void {
    this.validacao.marcar(this.codigo(), chave, status);
  }

  protected corrigir(chave: string, valor: string): void {
    this.validacao.corrigir(this.codigo(), chave, valor);
  }

  protected comentar(chave: string, comentario: string): void {
    this.validacao.comentar(this.codigo(), chave, comentario);
  }

  protected alertaResolvido(alerta: string): boolean {
    return this.validacao.alertaResolvido(this.codigo(), alerta);
  }

  protected alternarAlerta(alerta: string): void {
    this.validacao.alternarAlertaResolvido(this.codigo(), alerta);
  }

  protected marcarLote(): void {
    const marcados = this.validacao.marcarLote(this.codigo());
    this.avisar(
      marcados === 0
        ? 'Nenhum campo pendente de confiança alta sem alertas.'
        : marcados === 1
          ? '1 campo marcado como correto.'
          : `${marcados} campos marcados como corretos.`
    );
  }

  protected salvar(): void {
    this.validacao.salvar(this.codigo());
    this.avisar('Rascunho salvo neste aparelho.');
  }

  protected concluir(): void {
    if (this.validacao.concluir(this.codigo())) {
      void this.router.navigate(['/checagem', this.codigo(), 'resumo']);
    }
  }

  private avisar(mensagem: string): void {
    this.snackBar.open(mensagem, 'OK', { duration: 3000 });
  }
}
