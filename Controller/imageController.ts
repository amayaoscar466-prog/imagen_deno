// Controller/imageController.ts
import { Context, RouterContext, send } from "../Dependencies/dependencias.ts";
import { listUploadedFiles } from "../Helpers/fileHelper.ts";

const UPLOAD_DIR = "./uploads";

// POST /upload
export async function uploadImage(ctx: Context) {
  try {
    // En Oak v17, body ya NO es una función: es una propiedad.
    // .formData() nos da un FormData estándar (igual que en el navegador).
    const formData = await ctx.request.body.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      ctx.response.status = 400;
      ctx.response.body = { error: "No se recibió ninguna imagen (campo 'image')" };
      return;
    }

    const ext = file.name.slice(file.name.lastIndexOf("."));
    const uniqueName = `${crypto.randomUUID()}${ext}`;
    const bytes = new Uint8Array(await file.arrayBuffer());

    await Deno.mkdir(UPLOAD_DIR, { recursive: true });
    await Deno.writeFile(`${UPLOAD_DIR}/${uniqueName}`, bytes);

    ctx.response.status = 201;
    ctx.response.body = {
      url: `/images/${uniqueName}`,
      filename: uniqueName,
      originalName: file.name,
    };
  } catch (err) {
    ctx.response.status = 500;
    ctx.response.body = { error: `Error subiendo la imagen: ${err}` };
  }
}

// GET /images/:filename
export async function getImage(ctx: RouterContext<"/images/:filename">) {
  const filename = ctx.params.filename;

  if (!filename || filename.includes("..")) {
    ctx.response.status = 400;
    ctx.response.body = "Nombre de archivo inválido";
    return;
  }

  try {
    await send(ctx, filename, {
      root: `${Deno.cwd()}/uploads`,
    });
  } catch {
    ctx.response.status = 404;
    ctx.response.body = "Imagen no encontrada";
  }
}

// GET /api/images
export async function listImages(ctx: Context) {
  const files = await listUploadedFiles(UPLOAD_DIR);
  ctx.response.body = files;
}