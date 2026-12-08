// Máscara de CPF e RG em textos livres (ex.: qualificação dos locatários).
//
// Os números aparecem em formatos variados nos contratos ("CPF/MF sob o nº
// 000.000.000-00", "RG nº 00.000.000-00 SSP/BA", "Identidade 0000000",
// "CPF 000000000 00"...). A regra é: depois das palavras CPF, RG, C.I. ou
// identidade, o primeiro número que aparecer é mascarado, mantendo só os 2
// últimos dígitos. Números com cara de CPF (000.000.000-00) são mascarados
// mesmo sem a palavra antes.

const ROTULO = String.raw`(?:C\.?P\.?F|R\.?G|C\.\s?I\.|identidade|c[ée]dula\s+de\s+identidade)`;
// Prefixo entre a palavra e o número: sem dígitos e sem quebrar a frase.
const PREFIXO = String.raw`[^0-9,;]{0,40}?`;
// Número: dígitos com pontos, traços, barras e espaços internos (só antes de outro dígito).
const NUMERO = String.raw`\d(?:[\d.\-\/]|\s(?=\d))*\d`;

const COM_ROTULO = new RegExp(String.raw`(\b${ROTULO}(?![A-Za-z])${PREFIXO})(${NUMERO})`, 'gi');
const CPF_SOLTO = /\b\d{3}\.\d{3}\.\d{3}[-/]\d{2}\b/g;

/** Troca todos os dígitos por `*`, menos os 2 últimos. */
export function mascararNumero(numero: string): string {
  const totalDigitos = (numero.match(/\d/g) ?? []).length;
  let vistos = 0;
  return numero.replace(/\d/g, (digito) => {
    vistos++;
    return vistos > totalDigitos - 2 ? digito : '*';
  });
}

export function mascararDocumentos(texto: string): string {
  return texto
    .replace(COM_ROTULO, (_trecho, prefixo: string, numero: string) => prefixo + mascararNumero(numero))
    .replace(CPF_SOLTO, (numero) => mascararNumero(numero));
}
