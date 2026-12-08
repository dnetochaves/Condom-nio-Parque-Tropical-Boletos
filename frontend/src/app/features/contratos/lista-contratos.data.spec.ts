// Confere o arquivo publicado com a lista de contratos (transcrição do PDF
// "LISTA DE CONTRATOS - 08-12-2026").
import dados from '../../../../public/data/lista-contratos.json';
import { ListaContratos } from './lista-contratos.model';

const lista = dados as ListaContratos;

describe('data/lista-contratos.json', () => {
  it('tem os 24 contratos do PDF: 11 vigentes e 13 encerrados, vigentes primeiro', () => {
    expect(lista.contratos.length).toBe(24);
    const prazos = lista.contratos.map((c) => c.prazo);
    expect(prazos.filter((p) => p === 'vigente').length).toBe(11);
    expect(prazos.filter((p) => p === 'encerrado').length).toBe(13);
    expect(prazos.slice(0, 11).every((p) => p === 'vigente')).toBe(true);
  });

  it('tem pastas únicas, datas dd/mm/aaaa e ao menos um locatário por contrato', () => {
    const pastas = lista.contratos.map((c) => c.pasta);
    expect(new Set(pastas).size).toBe(pastas.length);
    for (const contrato of lista.contratos) {
      expect(contrato.pasta).toMatch(/^\d{2}[A-Z]{2}\d{4}$/);
      expect(contrato.inicio).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
      expect(contrato.fim).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
      expect(contrato.locatarios.length).toBeGreaterThan(0);
      expect(typeof contrato.observacao).toBe('string');
    }
  });

  it('traz o cabeçalho do PDF', () => {
    expect(lista.empresa).toBe('Chaves Imobiliária');
    expect(lista.titulo).toBe('Contratos de locação - Condomínio Parque Tropical');
    expect(lista.situacaoEm).toBe('08/12/2026');
    expect(lista.comoLer.startsWith('Como ler:')).toBe(true);
  });

  it('não traz CPF, RG, renda nem contatos', () => {
    const texto = JSON.stringify(lista);
    expect(texto).not.toMatch(/\d{3}\.\d{3}\.\d{3}-\d{2}/);
    expect(texto).not.toMatch(/\b(CPF|RG|renda|celular|e-?mail)\b/i);
  });
});
