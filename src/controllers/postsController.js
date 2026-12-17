import { getAllPosts, getPostById, getPostByAuthor, createPost, updatePost, deletePost } from "../services/postsService.js";

// Validar que el ID sea un número entero 
const validId = (id) => /^[1-9]\d*$/.test(id);

// Listar publicaciones
export const getPosts = async (req, res, next) => {
    try {
        const posts = await getAllPosts();
        res.status(200).json(posts);

    } catch (error) {
        next(error);
    }
};

// Obtener publicación por ID
export const getPost = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: "El ID debe ser un número entero positivo"
            });
        }

        const post = await getPostById(id);

        if (!post) {
            return res.status(404).json({
                message: "Publicación no encontrada"
            });
        }

        res.status(200).json(post);
    } catch (error) {
        next(error);
    }
};

// Obtener publicaciones de un autor
export const getAuthorPosts = async (req, res, next) => {
    try {
        const { authorId } = req.params;

        if (!validId(authorId)) {
            return res.status(400).json({
                message: "El ID del autor no es válido"
            });
        }

        const posts = await getPostsByAuthor(authorId);

        if (posts.length === 0) {
            return res.status(404).json({
                message: "El autor no existe o no tiene publicaciones"
            });
        }

        res.status(200).json(posts);
    } catch (error) {
        next(error);
    }
};

// Crear publicación
export const postPost = async (req, res, next) => {
    try {
        const { title, content, author_id, published } = req.body;

        if (
            typeof title !== "string" || !title.trim() ||
            typeof content !== "string" || !content.trim() ||
            !Number.isInteger(author_id) || author_id <= 0 ||
            (published !== undefined && typeof published !== "boolean")
        ) {
            return res.status(400).json({
                message: "Título, contenido y author_id válido son obligatorios. published debe ser booleano"
            });
        }

        const post = await createPost( title.trim(), content.trim(), author_id, published ?? false);
        res.status(201).json(post);

    } catch (error) {
        if (error.code === "23503") {
            return res.status(400).json({
                message: "El autor indicado no existe"
            });
        }

        next(error);
    }
};

// Actualizar publicación
export const putPost = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, content, author_id, published } = req.body;

        if (!validId(id)) {
            return res.status(400).json({
                message: "El ID debe ser un número entero positivo"
            });
        }

        if (
            typeof title !== "string" || !title.trim() ||
            typeof content !== "string" || !content.trim() ||
            !Number.isInteger(author_id) || author_id <= 0 ||
            typeof published !== "boolean"
        ) {
            return res.status(400).json({
                message: "Debes enviar title, content, author_id válido y published booleano"
            });
        }

        const post = await updatePost( id, title.trim(), content.trim(), author_id, published);

        if (!post) {
            return res.status(404).json({
                message: "Publicación no encontrada"
            });
        }

        res.status(200).json(post);
    } catch (error) {
        if (error.code === "23503") {
            return res.status(400).json({
                message: "El autor indicado no existe"
            });
        }

        next(error);
    }
};

// Eliminar publicación (borrado lógico)
export const removePost = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: "El ID debe ser un número entero positivo"
            });
        }

        const post = await deletePost(id);

        if (!post) {
            return res.status(404).json({
                message: "Publicación no encontrada"
            });
        }

        res.status(200).json({
            message: "Publicación eliminada correctamente",
            post
        });
    } catch (error) {
        next(error);
    }
};