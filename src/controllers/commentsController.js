import { getAllComments, getCommentsByPost, createComment } from "../services/commentsService.js";

const validId = (id) => /^[1-9]\d*$/.test(id);

// Listar comentarios
export const getComments = async (req, res, next) => {
    try {
        const comments = await getAllComments();
        res.status(200).json(comments);
    } catch (error) {
        next(error);
    }
};

// Listar comentarios por publicación
export const getPostComments = async (req, res, next) => {
    try {
        const { postId } = req.params;

        if (!validId(postId)) {
            return res.status(400).json({
                message: "El ID de la publicación no es válido"
            });
        }

        const comments = await getCommentsByPost(postId);

        res.status(200).json(comments);
    } catch (error) {
        next(error);
    }
};

// Crear comentario
export const postComment = async (req, res, next) => {
    try {
        const { post_id, author_id, content } = req.body;

        if (
            !Number.isInteger(post_id) || post_id <= 0 ||
            !Number.isInteger(author_id) || author_id <= 0 ||
            typeof content !== "string" || !content.trim()
        ) {
            return res.status(400).json({
                message: "post_id, author_id y content son obligatorios y deben ser válidos"
            });
        }

        const comment = await createComment(
            post_id,
            author_id,
            content.trim()
        );

        if (!comment) {
            return res.status(404).json({
                message: "La publicación no existe o está eliminada"
            });
        }

        res.status(201).json(comment);

    } catch (error) {
        if (error.code === "23503") {
            return res.status(400).json({
                message: "El autor indicado no existe"
            });
        }

        next(error);
    }
};
