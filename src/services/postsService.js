import pool from "../db/config.js";

// Obtener publicaciones 
export const getAllPosts = async () => {
    const result = await pool.query(
        `SELECT posts.*, authors.name AS author_name, authors.email AS author_email 
        FROM posts
        INNER JOIN authors on posts.author_id = authors.id
        WHERE posts.deleted = FALSE
        ORDER BY posts.id ASC`
    );

    return result.rows;

// INNER JOIN: permite obtener los datos de la publicación 
// junto con el nombre y correo de su autor.
// WHERE posts.deleted = FALSE: evita mostrar publicaciones 
// eliminadas.

};

// Obtener publicacion id 
export const getPostById = async (id) => {
    const result = await pool.query(
         `SELECT posts.*, authors.name AS author_name, authors.email AS author_email
         FROM posts
         INNER JOIN authors ON posts.author_id = authors.id
         WHERE posts.id = $1 AND posts.deleted = FALSE`,
        [id]
    );

    return result.rows[0];
};

// Obtener publicacion por autor 
export const getPostByAuthor = async (authorId) => {
    const result = await pool.query(
        `SELECT posts.*, authors.name AS author_name, authors.email AS author_email
         FROM posts
         INNER JOIN authors ON posts.author_id = authors.id
         WHERE posts.author_id = $1 AND posts.deleted = FALSE
         ORDER BY posts.id ASC`,
        [authorId]
    );

    return result.rows;
};

// Crear publicación
export const createPost = async (title, content, author_id,published) => {
    const result = await pool.query(
        `INSERT INTO posts (title, content, author_id, published)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [title, content, author_id, published]
    );

    return result.rows[0];
};

// Actualizar publicación
export const updatePost = async (id, title, content, author_id, published) => {
    const result = await pool.query(
        `UPDATE posts
         SET title = $1,
             content = $2,
             author_id = $3,
             published = $4
         WHERE id = $5 AND deleted = FALSE
         RETURNING *`,
        [title, content, author_id, published, id]
    );

    return result.rows[0];
};

// Eliminar publicación 
export const deletePost = async (id) => {
    const result = await pool.query(
        `UPDATE posts
         SET deleted = TRUE
         WHERE id = $1 AND deleted = FALSE
         RETURNING *`,
        [id]
    );

    return result.rows[0];

    // UPDATE SET deleted = TRUE: es un borrado lógico.
    // La publicación deja de aparecer en
    // las consultas, pero permanece almacenada en PostgreSQL.
};