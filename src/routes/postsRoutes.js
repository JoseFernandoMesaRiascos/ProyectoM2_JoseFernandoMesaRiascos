
import { Router } from "express";

import { getPosts, getPost, getAuthorPosts, postPost, putPost, removePost} from "../controllers/postsController.js";

const router = Router();

// Listar publicaciones
router.get("/", getPosts);
// Publicaciones de un autor (debe ir antes de /:id)
router.get("/author/:authorId", getAuthorPosts);
// Obtener publicación por ID
router.get("/:id", getPost);
// Crear publicación
router.post("/", postPost);
// Actualizar publicación
router.put("/:id", putPost);
// Eliminar publicación
router.delete("/:id", removePost);

export default router;
