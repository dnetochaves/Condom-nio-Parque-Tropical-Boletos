import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { catchError, from, of, switchMap } from 'rxjs';
import { AcessoService } from './acesso.service';
import { AcessoInfo } from './acesso.model';

@Component({
  selector: 'app-login-page',
  imports: [MatToolbarModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private readonly acessoService = inject(AcessoService);
  private readonly router = inject(Router);

  protected readonly dados = toSignal(this.acessoService.carregar());
  protected readonly erro = signal<string | null>(null);

  protected readonly mensagemInicial = toSignal(
    this.acessoService.carregar().pipe(
      switchMap((dados) => from(this.mensagemParaSessaoGuardada(dados))),
      catchError(() => of(null))
    ),
    { initialValue: null }
  );

  private async mensagemParaSessaoGuardada(dados: AcessoInfo): Promise<string | null> {
    if (!this.acessoService.tokenGuardado()) {
      return null;
    }
    return (await this.acessoService.sessaoValida(dados))
      ? null
      : 'Seu token de acesso expirou. Solicite um novo token.';
  }

  protected async entrar(tokenDigitado: string): Promise<void> {
    const dados = this.dados();
    if (!dados) {
      this.erro.set('Não foi possível carregar as informações de acesso. Tente novamente em instantes.');
      return;
    }

    const token = tokenDigitado.trim();
    let correto: boolean;
    try {
      correto = await this.acessoService.tokenCorreto(token, dados);
    } catch {
      this.erro.set('Não foi possível verificar o token neste navegador. Abra o site por um endereço https.');
      return;
    }
    if (!correto) {
      this.erro.set('Token incorreto.');
      return;
    }

    if (new Date() >= new Date(dados.expiraEm)) {
      this.erro.set('Este token expirou. Solicite um novo token.');
      return;
    }

    this.acessoService.registrarLogin(token);
    this.erro.set(null);
    await this.router.navigateByUrl('/');
  }
}
