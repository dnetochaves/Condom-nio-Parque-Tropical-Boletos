// Apoio aos testes: usa SOMENTE o arquivo de exemplo fictício do pacote da
// Chaves. Nunca coloque dados reais de contratos no repositório.
import exemplo from './contratos.exemplo.json';
import { ArquivoContratos, Contrato } from '../contratos.model';

/** Cópia nova do arquivo de exemplo (pode ser alterada à vontade no teste). */
export function arquivoExemplo(): ArquivoContratos {
  return structuredClone(exemplo) as unknown as ArquivoContratos;
}

export function textoExemplo(): string {
  return JSON.stringify(exemplo);
}

export function contratoExemplo(codigo: 'EX0001' | 'EX0002'): Contrato {
  const contrato = arquivoExemplo().contratos.find((c) => c.codigo === codigo);
  if (!contrato) throw new Error('contrato de exemplo não encontrado');
  return contrato;
}

/** Armazenamento em memória com a mesma interface do localStorage. */
export class ArmazenamentoMemoria implements Storage {
  private dados = new Map<string, string>();
  get length(): number {
    return this.dados.size;
  }
  clear(): void {
    this.dados.clear();
  }
  getItem(chave: string): string | null {
    return this.dados.get(chave) ?? null;
  }
  key(indice: number): string | null {
    return [...this.dados.keys()][indice] ?? null;
  }
  removeItem(chave: string): void {
    this.dados.delete(chave);
  }
  setItem(chave: string, valor: string): void {
    this.dados.set(chave, String(valor));
  }
}
