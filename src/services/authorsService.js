import pool from "../db/config.js";

// Obtener todos los autores 
export const getAllAuthors = async () => {
    const result = await pool.query(
        "SELECT * FROM authors ORDER BY id ASC"
    );

    return result.rows;

    // pool.query() ejecuta una consulta SQL en PostgreSQL.
    // SELECT * FROM authors obtiene todos los autores.
    // ORDER BY id ASC los organiza por ID ascendente.
    // result.rows contiene los registros obtenidos.
};


// Obtener autor por id 
export const getAuthorById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM authors WHERE id = $1",
        [id]
    );

    return result.rows[0];

    //$1 es un parámetro que PostgreSQL reemplaza con el valor recibido.
    //[id] proporciona ese valor.
    //result.rows[0] devuelve el primer autor encontrado.
    //Si no existe, devuelve undefined.
};

// Crear un autor 
export const createAuthor = async (name, email, bio) => {
    const result = await pool.query(
        `INSERT INTO authors (name, email, bio)
        VALUES ($1, $2, $3)
        RETURNING *`,
        [name, email, bio]
    ); 

    return result.rows[0];
};

// Actualizar un autor 
export const updateAuthor = async (id, name, email, bio) => {
    const result = await pool.query(
        `UPDATE authors
        SET name = $1, email = $2, bio = $3
        WHERE id = $4
        RETURNING *`,
        [name, email, bio, id]
    );

    return result.rows[0];
};

// Eliminar un author 
export const deleteAuthor = async (id) => {
    const result = await pool.query(
        "DELETE FROM authors WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
}
