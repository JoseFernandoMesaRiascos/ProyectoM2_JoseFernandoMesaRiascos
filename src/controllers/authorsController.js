import { getAllAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor } from "../services/authorsService.js";

// Obtener todos los autores
export const getAuthors = async (req, res, next) => {
    try {
        const authors = await getAllAuthors();
        res.status(200).json(authors);
    } catch (error) {
        next(error);
    }
};

// Obtener los autores por id
export const getAuthor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const author = await getAuthorById(id);

        if (!author) {
            return res.status(404).json({
                messaje: "Autor no encontrado"
            });
        }

        res.status(200).json(author);

    } catch (error) {
        next(error);        
    }
};

// Crear un autor 
export const postAuthor = async (req, res, next) => {
    try {
        const { name, email, bio } = req.body;

        if (!name?.trim() || !email?.trim()) {
            return res.status(400).json({
                message: "El nombre y el correo son obligatorios"
            });
        }

        const author = await createAuthor(name.trim(), email.trim(), bio);
        res.status(201).json(author);
        
    } catch (error) {
        if (error.code === "23505") {
            return res.status(400).json({
                message: "El correo electrónico ya está registrado"
            });
        }
        
        next(error);
    }
    //400: Si falta el nombre o el correo.
    //23505: Código de PostgreSQL que identifica una 
    // violación de unicidad, por ejemplo, un correo duplicado.
};

// Actualizar un autor 
export const putAuthor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, bio } = req.body;

        if (!name?.trim() || !email?.trim()) {
            return res.status(400).json({
                message: "El nombre y el correo son obligatorios"
            });
        }

        const author = await updateAuthor( id, name.trim(), email.trim(), bio);

        if (!author) {
            return res.status(404).json({
                message: "Autor no encontrado"
            });
        }

        res.status(200).json(author);

    } catch (error) {
        if (error.code === "23505") {
            return res.status(400).json({
                message: "El correo electrónico ya está registrado"
            });
        }

        next(error);
    }
};

// Eliminar un autor 
export const removeAuthor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const author = await deleteAuthor(id);

        if (!author) {
            return res.status(404).json({
                message: "Autor no encontrado"
            });
        }

        res.status(200).json({
            message: "Autor eliminado correctamente",
            author
        });
    } catch (error) {
        next(error);
    }
};

