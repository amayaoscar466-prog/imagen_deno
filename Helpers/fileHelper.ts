// Helpers/fileHelper.ts
// Funciones chiquitas y reutilizables que no son ni "modelo" ni "controlador".

export async function listUploadedFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  try {
    for await (const entry of Deno.readDir(dir)) {
      if (entry.isFile && entry.name !== ".gitkeep") {
        files.push(entry.name);
      }
    }
  } catch {
    // Si la carpeta no existe todavía, la creamos y devolvemos vacío
    await Deno.mkdir(dir, { recursive: true });
  }
  return files;
}