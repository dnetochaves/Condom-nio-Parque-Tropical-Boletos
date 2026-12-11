import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { AcessoInfo } from './acesso.model';

const STORAGE_KEY = 'pqt-acesso-token';

/** Token guardado neste navegador, se houver (sem conferir se ainda vale). */
export function lerTokenGuardado(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** SHA-256 do texto, em hexadecimal minúsculo (exige contexto seguro: https ou localhost). */
export async function sha256Hex(texto: string): Promise<string> {
  const resumo = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return Array.from(new Uint8Array(resumo), (b) => b.toString(16).padStart(2, '0')).join('');
}

@Injectable({ providedIn: 'root' })
export class AcessoService {
  private readonly http = inject(HttpClient);

  private readonly acesso$: Observable<AcessoInfo> = this.http
    .get<AcessoInfo>(`data/acesso.json?t=${Date.now()}`)
    .pipe(shareReplay(1));

  carregar(): Observable<AcessoInfo> {
    return this.acesso$;
  }

  /** O token digitado é o vigente? (compara o resumo SHA-256; não olha a validade) */
  async tokenCorreto(token: string, acesso: AcessoInfo): Promise<boolean> {
    return (await sha256Hex(token)) === acesso.tokenHash.toLowerCase();
  }

  /** Há um token guardado que ainda é o vigente e está dentro da validade? */
  async sessaoValida(acesso: AcessoInfo): Promise<boolean> {
    const guardado = this.tokenGuardado();
    if (!guardado || new Date() >= new Date(acesso.expiraEm)) {
      return false;
    }
    return this.tokenCorreto(guardado, acesso);
  }

  registrarLogin(token: string): void {
    try {
      localStorage.setItem(STORAGE_KEY, token);
    } catch {
      // localStorage indisponível (ex.: navegação privada) — sessão não persiste entre recarregamentos.
    }
  }

  tokenGuardado(): string | null {
    return lerTokenGuardado();
  }
}
