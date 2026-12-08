import { Component, computed, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ItemValidavel, MarcacaoItem, StatusItem, TipoCorrecao } from '../contratos.model';
import { LIMITE_COMENTARIO } from '../exportacao';
import { statusEfetivo, validarCorrecao } from '../itens-validacao';
import { mascararDocumentos } from '../mascara-documentos';

const EXEMPLOS: Readonly<Record<TipoCorrecao, string>> = {
  data: 'dd/mm/aaaa',
  dinheiro: '0.000,00',
  cep: '00.000-000',
  dia: 'dia de 1 a 31',
  inteiro: 'número inteiro',
  texto: '',
};

const ROTULOS_CONFIANCA: Readonly<Record<string, string>> = {
  alta: 'Confiança alta',
  media: 'Confiança média',
  baixa: 'Confiança baixa',
};

let proximoId = 0;

/** Uma informação a conferir, com os botões Correto / Incorreto / Não consta. */
@Component({
  selector: 'app-item-validacao',
  imports: [MatButtonModule, MatButtonToggleModule, MatFormFieldModule, MatIconModule, MatInputModule],
  templateUrl: './item-validacao.html',
  styleUrl: './item-validacao.scss',
})
export class ItemValidacao {
  readonly item = input.required<ItemValidavel>();
  readonly marcacao = input<MarcacaoItem | undefined>(undefined);

  readonly marcar = output<StatusItem>();
  readonly corrigir = output<string>();
  readonly comentar = output<string>();

  protected readonly id = `item-validacao-${proximoId++}`;
  protected readonly limiteComentario = LIMITE_COMENTARIO;
  protected readonly mostrarOriginal = signal(false);
  private readonly comentarioAberto = signal(false);

  protected readonly status = computed(() => statusEfetivo(this.item(), this.marcacao()));
  /** Botão escolhido pela pessoa (um "incorreto" sem correção ainda aparece selecionado). */
  protected readonly escolha = computed(() => {
    const status = this.marcacao()?.status;
    return status && status !== 'pendente' ? status : null;
  });
  protected readonly destacado = computed(() => this.item().confianca === 'baixa' || this.item().alertas.length > 0);
  protected readonly rotuloConfianca = computed(() => {
    const confianca = this.item().confianca;
    return confianca ? ROTULOS_CONFIANCA[confianca] : null;
  });

  protected readonly valorTexto = computed(() => {
    const valor = this.item().valor;
    return valor === null ? '' : String(valor);
  });
  protected readonly valorMascarado = computed(() => mascararDocumentos(this.valorTexto()));
  protected readonly temDocumento = computed(() => this.valorMascarado() !== this.valorTexto());
  protected readonly valorExibido = computed(() =>
    this.mostrarOriginal() ? this.valorTexto() : this.valorMascarado()
  );
  protected readonly alertas = computed(() => this.item().alertas.map(mascararDocumentos));

  /** Campo de correção: aberto em "Incorreto" e, nos itens sem valor, já de início. */
  protected readonly mostrarCorrecao = computed(() => {
    const escolha = this.escolha();
    return escolha === 'incorreto' || (this.item().vazio && escolha === null);
  });
  protected readonly erroCorrecao = computed(() => {
    if (this.escolha() !== 'incorreto') return null;
    return validarCorrecao(this.item().tipo, this.marcacao()?.valorCorrigido);
  });
  protected readonly exemploCorrecao = computed(() => EXEMPLOS[this.item().tipo]);
  protected readonly comentarioVisivel = computed(
    () => this.comentarioAberto() || this.destacado() || !!this.marcacao()?.comentario
  );

  protected abrirComentario(): void {
    this.comentarioAberto.set(true);
  }

  protected alternarOriginal(): void {
    this.mostrarOriginal.update((v) => !v);
  }
}
