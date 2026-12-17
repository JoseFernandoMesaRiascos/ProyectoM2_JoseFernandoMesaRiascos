import pool from "../db/config.js";

// Obtener todos los comentarios
export const getAllComments = async () => {
    const result = await pool.query(
        `SELECT comments.*, 
                authors.name AS author_name,
                posts.title AS post_title
         FROM comments
         INNER JOIN authors ON comments.author_id = authors.id
         INNER JOIN posts ON comments.post_id = posts.id
         WHERE posts.deleted = FALSE
         ORDER BY comments.id ASC`
    );

    return result.rows;
};

// Obtener comentarios de una publicación
export const getCommentsByPost = async (postId) => {
    const result = await pool.query(
        `SELECT comments.*, authors.name AS author_name
         FROM comments
         INNER JOIN authors ON comments.author_id = authors.id
         INNER JOIN posts ON comments.post_id = posts.id
         WHERE comments.post_id = $1
         AND posts.deleted = FALSE
         ORDER BY comments.id ASC`,
        [postId]
    );

    return result.rows;
};

// Crear comentario
export const createComment = async (postId, authorId, content) => {
    const result = await pool.query(
        `INSERT INTO comments (post_id, author_id, content)
         SELECT $1, $2, $3
         WHERE EXISTS (
             SELECT 1 FROM posts
             WHERE id = $1 AND deleted = FALSE
         )
         RETURNING *`,
        [postId, authorId, content]
    );

    return result.rows[0];
};
