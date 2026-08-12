// app.ts
import { Application, send, oakCors } from "./Dependencies/dependencias.ts";
import { logger } from "./Middleware/logger.ts";
import router from "./Router/imageRouter.ts";

const app = new Application();
const PORT = 8000;

app.use(oakCors()); // reemplaza al middleware de cors casero
app.use(logger);

app.use(router.routes());
app.use(router.allowedMethods());

app.use(async (ctx, next) => {
  try {
    await send(ctx, ctx.request.url.pathname, {
      root: `${Deno.cwd()}/public`,
      index: "index.html",
    });
  } catch {
    await next();
  }
});

app.addEventListener("listen", () => {
  console.log(`Servidor Oak corriendo en http://localhost:${PORT}`);
});

await app.listen({ port: PORT });