import { Injectable } from '@angular/core';

/**
 * Baixa um arquivo gerado no próprio navegador (nada é enviado pela rede).
 */
@Injectable({ providedIn: 'root' })
export class DownloadService {
  baixar(nomeArquivo: string, conteudo: string, tipo: string): void {
    const blob = new Blob([conteudo], { type: tipo });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nomeArquivo;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}
