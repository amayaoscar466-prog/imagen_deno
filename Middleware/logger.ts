// Middleware/logger.ts
// En Oak, un middleware es una función (ctx, next) => {...}
// ctx = contexto de la request/response actual
// next = función para pasarle el control al siguiente middleware/ruta

import { Context } from "../Dependencies/dependencias.ts";

export async function logger(ctx: Context, next: () => Promise<unknown>) {
  const start = Date.now();
  await next(); // dejamos que la cadena siga (rutas, etc.)
  const ms = Date.now() - start;
  console.log(
    `${ctx.request.method} ${ctx.request.url.pathname} -> ${ctx.response.status} (${ms}ms)`,
  );
}