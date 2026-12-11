/** Substitui o `localStorage` global por um armazenamento em memória (o do ambiente de testes não é confiável). */
export function instalarArmazenamentoFalso(): void {
  const dados = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (chave: string) => dados.get(chave) ?? null,
    setItem: (chave: string, valor: string) => void dados.set(chave, String(valor)),
    removeItem: (chave: string) => void dados.delete(chave),
    clear: () => dados.clear(),
  });
}
