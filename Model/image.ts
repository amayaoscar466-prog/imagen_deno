// Model/Image.ts
// Acá no hay base de datos (guardamos en el filesystem), pero igual
// definimos la "forma" de los datos que viajan por la app.

export interface UploadedImage {
  filename: string; // nombre guardado en /uploads
  url: string; // ruta pública, ej: /images/xxxx.png
}