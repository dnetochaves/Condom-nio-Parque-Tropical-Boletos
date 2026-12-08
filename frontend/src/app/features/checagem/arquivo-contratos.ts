import { ArquivoContratos } from './contratos.model';

export type ResultadoLeitura = { ok: true; arquivo: ArquivoContratos } | { ok: false; erro: string };

// Mensagens fixas: nunca repetir o conteúdo do arquivo (pode ter dados pessoais).
export const ERRO_NAO_E_JSON = 'Este arquivo não é um arquivo de contratos válido (não é um JSON).';
export const ERRO_ESTRUTURA =
  'Este arquivo não é um arquivo de contratos válido: confira se escolheu o contratos.json certo.';
export const ERRO_VAZIO = 'O arquivo não tem nenhum contrato.';

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function contratoValido(contrato: unknown): boolean {
  if (!ehObjeto(contrato)) return false;
  if (typeof contrato['codigo'] !== 'string' || contrato['codigo'].trim() === '') return false;
  if (!Array.isArray(contrato['campos']) || !Array.isArray(contrato['locatarios'])) return false;
  const camposOk = contrato['campos'].every(
    (campo) => ehObjeto(campo) && typeof campo['campo'] === 'string' && typeof campo['rotulo'] === 'string'
  );
  const locatariosOk = contrato['locatarios'].every(
    (pessoa) => ehObjeto(pessoa) && typeof pessoa['nome'] === 'string'
  );
  const alertas = contrato['alertas_gerais'];
  const alertasOk = alertas === undefined || (Array.isArray(alertas) && alertas.every((a) => typeof a === 'string'));
  return camposOk && locatariosOk && alertasOk;
}

/**
 * Interpreta o texto de um `contratos.json` e confere a estrutura mínima
 * esperada (lista `contratos` com `codigo`, `campos` e `locatarios`).
 */
export function interpretarArquivoContratos(texto: string): ResultadoLeitura {
  let dados: unknown;
  try {
    dados = JSON.parse(texto);
  } catch {
    return { ok: false, erro: ERRO_NAO_E_JSON };
  }
  if (!ehObjeto(dados) || !Array.isArray(dados['contratos'])) {
    return { ok: false, erro: ERRO_ESTRUTURA };
  }
  const contratos = dados['contratos'];
  if (contratos.length === 0) return { ok: false, erro: ERRO_VAZIO };
  if (!contratos.every(contratoValido)) return { ok: false, erro: ERRO_ESTRUTURA };

  const codigos = new Set(contratos.map((c) => (c as { codigo: string }).codigo));
  if (codigos.size !== contratos.length) return { ok: false, erro: ERRO_ESTRUTURA };

  return { ok: true, arquivo: dados as unknown as ArquivoContratos };
}
