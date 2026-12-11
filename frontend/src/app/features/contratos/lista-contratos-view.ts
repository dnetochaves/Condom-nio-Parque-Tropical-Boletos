import { Component, computed, input } from '@angular/core';
import { ContratoLista, ListaContratos, PrazoContrato } from './lista-contratos.model';

interface Secao {
  prazo: PrazoContrato;
  titulo: string;
  contratos: ContratoLista[];
}

const TITULOS_SECAO: Readonly<Record<PrazoContrato, string>> = {
  vigente: 'Prazo vigente',
  encerrado: 'Prazo encerrado - confirmar situação',
};

/** Desenha a lista de contratos (cabeçalho, situação, "Como ler", seções e tabelas/cartões). Somente leitura. */
@Component({
  selector: 'app-lista-contratos-view',
  templateUrl: './lista-contratos-view.html',
  styleUrl: './lista-contratos-view.scss',
})
export class ListaContratosView {
  readonly lista = input.required<ListaContratos>();

  protected readonly colunas = ['Pasta', 'Imóvel', 'Início', 'Fim', 'Locatários (como no contrato)', 'Observação'];

  protected readonly secoes = computed<Secao[]>(() => {
    const contratos = this.lista().contratos;
    return (['vigente', 'encerrado'] as const).map((prazo) => ({
      prazo,
      titulo: TITULOS_SECAO[prazo],
      contratos: contratos.filter((c) => c.prazo === prazo),
    }));
  });

  protected readonly resumo = computed(() => {
    const lista = this.lista();
    const [vigentes, encerrados] = this.secoes().map((s) => s.contratos.length);
    return (
      `Situação em ${lista.situacaoEm} | ${lista.contratos.length} contratos: ` +
      `${vigentes} com prazo vigente e ${encerrados} com prazo encerrado | Proprietário: ${lista.proprietario}`
    );
  });
}
