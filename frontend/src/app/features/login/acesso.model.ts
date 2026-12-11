/** Conteúdo de `data/acesso.json`: só o resumo (SHA-256 em hexadecimal) do token, nunca o texto dele. */
export interface AcessoInfo {
  tokenHash: string;
  geradoEm: string;
  expiraEm: string;
}
