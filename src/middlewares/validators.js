// Validar IDs positivos
export const validateIdParam = (paramName) => {
    return (req, res, next) => {
        const id = req.params[paramName];

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: `El parámetro ${paramName} debe ser un ID válido`
            });
        }

        next();
    };
};

// Validar textos obligatorios
export const isNonEmptyString = (value) => {
    return typeof value === "string" && value.trim().length > 0;
};

// Validar formato básico de correo
export const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};