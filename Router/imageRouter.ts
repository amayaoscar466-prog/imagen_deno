// Router/imageRouter.ts
import { Router } from "../Dependencies/dependencias.ts";
import {
  getImage,
  listImages,
  uploadImage,
} from "../Controller/imageController.ts";

const router = new Router();

router
  .post("/upload", uploadImage)
  .get("/images/:filename", getImage)
  .get("/api/images", listImages);

export default router;