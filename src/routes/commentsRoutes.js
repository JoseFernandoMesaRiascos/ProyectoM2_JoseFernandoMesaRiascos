import { Router } from "express";
import { getComments, getPostComments, postComment } from "../controllers/commentsController.js";

const router = Router();

// Listar todos los comentarios
router.get("/", getComments);
// Listar comentarios de una publicación
router.get("/post/:postId", getPostComments);
// Crear comentario
router.post("/", postComment);

export default router;
