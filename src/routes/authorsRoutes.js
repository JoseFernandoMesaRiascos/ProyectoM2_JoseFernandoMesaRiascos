import { Router } from "express";
import { getAuthors, getAuthor, postAuthor, putAuthor, removeAuthor } from "../controllers/authorsController.js";
import { validateIdParam } from "../middlewares/validators.js";
const router = Router();
// Listar todos los autores
router.get("/", getAuthors);
// Obtener autor por ID
router.get("/:id",getAuthor);
// Crear autor
router.post("/",postAuthor);
// Actualiza autor 
router.put("/:id", putAuthor);
// Elimina autor 
router.delete("/:id",removeAuthor);

export default router;