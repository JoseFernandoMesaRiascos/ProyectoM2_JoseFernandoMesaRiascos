CREATE TABLE authors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(155) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
);

CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    author_id INTEGER NOT NULL,
    published BOOLEAN DEFAULT FALSE,
    deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE,
    
    ALTER TABLE posts
    CONSTRAINT posts_title_not_empty
    CHECK (lENGTH(TRIM(title)) > 0),
    CONSTRAINT posts_content_not_empty
    CHECK (lENGTH(TRIM(content)) > 0)
);

-- Validacion: TRIM()Elimina espacios al principio y al final.
-- LENGTH() Cuenta los caracteres.
-- CHECK()Verifica que se cumpla una condición.
ALTER TABLE authors
ADD CONSTRAINT authors_name_not_empty
CHECK (LENGTH(TRIM(name)) > 0);

ALTER TABLE posts
ADD CONSTRAINT posts_title_not_empty
CHECK (LENGTH(TRIM(title)) > 0);

ALTER TABLE posts
ADD CONSTRAINT posts_content_not_empty
CHECK (LENGTH(TRIM(content)) > 0);
-- Crear índices para mejorar consulta por autor.
CREATE INDEX IF NOT EXISTS idx_posts_author_id
ON posts(author_id);
-- Ayuda con consultas que filtran u ordenan publicaciones por fecha.
CREATE INDEX IF NOT EXISTS idx_posts_created_at
ON posts(created_at);


CREATE TABLE IF NOT EXISTS comments (
    id SERIAL PRIMARY KEY,
    post_id INTEGER NOT NULL,
    author_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Relación con publicaciones
    CONSTRAINT comments_post_fk
    FOREIGN KEY (post_id)
    REFERENCES posts(id)
    ON DELETE CASCADE,

    -- Relación con autores
    CONSTRAINT comments_author_fk
    FOREIGN KEY (author_id)
    REFERENCES authors(id)
    ON DELETE CASCADE,

    -- Evitar comentarios vacíos
    CONSTRAINT comments_content_not_empty
    CHECK (LENGTH(TRIM(content)) > 0)
);



-- Índice de comentarios


CREATE INDEX IF NOT EXISTS idx_comments_post_id
ON comments(post_id);

CREATE INDEX IF NOT EXISTS idx_comments_author_id
ON comments(author_id);
