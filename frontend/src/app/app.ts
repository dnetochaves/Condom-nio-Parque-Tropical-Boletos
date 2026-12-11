import { Component, computed, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

interface ItemMenu {
  rota: string;
  icone: string;
  rotulo: string;
  visivel: boolean;
}

// Dashboard e Financeiro estão ocultos do menu por enquanto (não serão usados no
// momento); as telas e rotas continuam existindo e abrem pelo endereço direto.
// Para reexibir um item, troque `visivel` para `true`.
const ITENS_MENU: readonly ItemMenu[] = [
  { rota: '/boletos', icone: 'receipt_long', rotulo: 'Boletos', visivel: true },
  { rota: '/contratos', icone: 'description', rotulo: 'Contratos', visivel: true },
  { rota: '/dashboard', icone: 'dashboard', rotulo: 'Dashboard', visivel: false },
  { rota: '/financeiro', icone: 'bar_chart', rotulo: 'Financeiro', visivel: false },
];

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd),
      map((evento) => evento.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  // Sem menu inferior no login e nas páginas públicas (sem sessão).
  protected readonly semMenu = computed(() => {
    const url = this.url();
    return url.startsWith('/login') || url.startsWith('/publico');
  });

  protected readonly itensMenu = ITENS_MENU.filter((item) => item.visivel);
}
