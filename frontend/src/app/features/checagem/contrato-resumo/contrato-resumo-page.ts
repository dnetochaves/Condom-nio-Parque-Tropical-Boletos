import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ContratosValidacaoService } from '../contratos-validacao.service';
import { DownloadService } from '../download.service';

@Component({
  selector: 'app-contrato-resumo-page',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatToolbarModule],
  templateUrl: './contrato-resumo-page.html',
  styleUrl: './contrato-resumo-page.scss',
})
export class ContratoResumoPage {
  private readonly validacao = inject(ContratosValidacaoService);
  private readonly download = inject(DownloadService);

  protected readonly codigo = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('codigo') ?? '')), {
    initialValue: '',
  });
  protected readonly contrato = computed(() => this.validacao.contrato(this.codigo()));
  protected readonly resumo = computed(() => this.validacao.resumo(this.codigo()));

  protected exportarJson(): void {
    const validacao = this.validacao.validacao(this.codigo());
    if (!validacao) return;
    this.download.baixar(
      `validacao-${this.codigo()}.json`,
      JSON.stringify(validacao, null, 2),
      'application/json;charset=utf-8'
    );
  }

  protected exportarPlanilha(): void {
    this.download.baixar(`correcoes-${this.codigo()}.csv`, this.validacao.csv(this.codigo()), 'text/csv;charset=utf-8');
  }
}
