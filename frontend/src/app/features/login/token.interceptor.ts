import { HttpInterceptorFn } from '@angular/common/http';
import { lerTokenGuardado } from './acesso.service';

/** Endereços que o servidor entrega sem token (ver a capability acesso-servidor). */
function eAberto(metodo: string, caminho: string): boolean {
  return (
    caminho === 'data/acesso.json' ||
    caminho === 'api/publico/contratos' ||
    (caminho === 'api/publicacao/contratos' && metodo === 'GET')
  );
}

/** Envia o token guardado nos pedidos de dados (`data/`) e da API (`api/`) que exigem token. */
export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const caminho = req.url.replace(/^\/+/, '').split('?')[0];
  const token = lerTokenGuardado();
  if (!token || !(caminho.startsWith('data/') || caminho.startsWith('api/')) || eAberto(req.method, caminho)) {
    return next(req);
  }
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
