# API REST - Node.js, Express y PostgreSQL

API REST desarrollada con Node.js, Express y PostgreSQL para gestionar autores, publicaciones y comentarios. El proyecto implementa operaciones CRUD, validaciones, manejo centralizado de errores y documentación mediante OpenAPI/Swagger.

## 1. Descripción del proyecto

Este proyecto consiste en el desarrollo de una API REST inspirada en JSONPlaceholder, cuyo objetivo es practicar la construcción de servicios backend utilizando Node.js y PostgreSQL.

La API permite administrar tres entidades principales:

- **Authors:** registro y administración de autores.
- **Posts:** creación, consulta, actualización y eliminación de publicaciones.
- **Comments:** administración de comentarios asociados a publicaciones y autores.

También incorpora validaciones de datos, consultas SQL parametrizadas, relaciones entre tablas y manejo centralizado de errores.

## 2. Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| Express 5 | Framework para construir la API |
| PostgreSQL | Sistema de gestión de base de datos |
| pg | Conexión entre Node.js y PostgreSQL |
| dotenv | Gestión de variables de entorno |
| Vistest | Pruebas automatizadas |
| Supertest | Pruebas de endpoints HTTP |
| Swagger UI Express | Visualización de documentación |
| OpenAPI | Especificación de la API |
| YAML.js | Lectura del archivo OpenAPI |

## 3. Estructura del proyecto

```text
ProyectoM2_JoseFernandoMesaRiascos/
│
├── src/
│   ├── app.js
│   ├── index.js
│   │
│   ├── controllers/
│   │   ├── authorsController.js
│   │   ├── commentsController.js
│   │   └── postsController.js
│   │
│   ├── db/
│   │   ├── config.js
│   │   ├── setup.sql
│   │   ├── seed.sql
│   │   └── test-connection.js
│   │
│   ├── docs/
│   │   └── openapi.yaml
│   │
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   └── validators.js
│   │
│   ├── routes/
│   │   ├── authorsRoutes.js
│   │   ├── commentsRoutes.js
│   │   └── postsRoutes.js
│   │
│   ├── services/
│   │   ├── authorsService.js
│   │   ├── commentsService.js
│   │   └── postsService.js
│   │
│   └── tests/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 4. Requisitos previos

Antes de ejecutar el proyecto, es necesario tener instalado:

- Node.js (versión compatible con las dependencias).
- npm.
- PostgreSQL.
- Visual Studio Code (recomendado).
- Git (opcional).

## 5. Instalación y configuración local

### 5.1 Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta:

```bash
cd ProyectoM2_JoseFernandoMesaRiascos
```

### 5.2 Instalar dependencias

```bash
npm install
```

### 5.3 Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`.

Ejemplo:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=nodejs
DB_USER=postgres
DB_PASSWORD=tu_contraseña
```

**Importante:** No subir el archivo `.env` al repositorio. Las credenciales deben mantenerse privadas.

### 5.4 Crear la base de datos

Desde PostgreSQL, crear una base de datos llamada `nodepg` o utilizar el nombre configurado en `DB_NAME`.

Después ejecutar el archivo:

```text
src/db/setup.sql
```

Este archivo contiene la estructura de las tablas y sus relaciones.

Posteriormente, ejecutar:

```text
src/db/seed.sql
```

Este archivo inserta registros de ejemplo para realizar pruebas.

### 5.5 Verificar la conexión

Ejecutar:

```bash
node src/db/test-connection.js
```

Si la conexión funciona correctamente, se mostrará un mensaje de conexión exitosa con PostgreSQL.

## 6. Ejecutar el proyecto

Para iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

Para iniciar el servidor normalmente:

```bash
npm start
```

Por defecto, la API estará disponible en:

```text
http://localhost:3000
```

### Verificar el estado del servidor

```http
GET /health
```

Este endpoint permite comprobar que el servidor está funcionando correctamente.

## 7. Endpoints disponibles

### Authors

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/authors` | Listar autores |
| GET | `/authors/:id` | Obtener autor por ID |
| POST | `/authors` | Crear autor |
| PUT | `/authors/:id` | Actualizar autor |
| DELETE | `/authors/:id` | Eliminar autor |

### Posts

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/posts` | Listar publicaciones |
| GET | `/posts/:id` | Obtener publicación por ID |
| GET | `/posts/author/:authorId` | Listar publicaciones de un autor |
| POST | `/posts` | Crear publicación |
| PUT | `/posts/:id` | Actualizar publicación |
| DELETE | `/posts/:id` | Eliminar publicación |

### Comments

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/comments` | Listar comentarios |
| GET | `/comments/post/:postId` | Listar comentarios de una publicación |
| POST | `/comments` | Crear comentario |

Los endpoints anteriores describen las operaciones previstas en el proyecto. Consultar Swagger para conocer los parámetros y cuerpos de solicitud definitivos.

## 8. Validaciones y manejo de errores

La API incorpora middleware de validación para verificar los datos recibidos antes de ejecutar las operaciones correspondientes.

Entre las validaciones principales se encuentran:

- Verificar que el nombre del autor no esté vacío.
- Validar que el correo electrónico sea único.
- Comprobar los campos obligatorios de las publicaciones.
- Verificar las relaciones entre autores, publicaciones y comentarios.
- Controlar identificadores inexistentes.

Se implementa un middleware global para centralizar el manejo de errores y devolver respuestas HTTP coherentes.

### Códigos HTTP utilizados

| Código | Descripción |
|---|---|
| 200 | Operación exitosa |
| 201 | Recurso creado |
| 204 | Recurso eliminado correctamente |
| 400 | Solicitud incorrecta o datos inválidos |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

## 9. Pruebas automatizadas

Se recomienda utilizar Vistest y Supertest para verificar el funcionamiento de los endpoints HTTP y el comportamiento de la API.

Para ejecutar las pruebas:

```bash
npm test
```

Para ejecutar Vitest una sola vez, sin modo interactivo:

```bash
npx vitest run
```

Las pruebas permiten verificar operaciones de autores, publicaciones, comentarios, validaciones y manejo de errores.

### Cobertura de pruebas

El proyecto contempla la posibilidad de generar reportes de cobertura para identificar qué partes del código están siendo evaluadas.

Para ejecutar la cobertura:

```bash
npm run test:coverage
```

## 10. Documentación OpenAPI / Swagger

La API cuenta con documentación basada en la especificación OpenAPI.

![](https://github.com/JoseFernandoMesaRiascos/ProyectoM2_JoseFernandoMesaRiascos/blob/c18daf3af378b10785d883f2ab8c27c880bf5d7d/Photos/Screenshot%202026-12-17%20053115.png)

El archivo principal se encuentra en:

```text
src/docs/openapi.yaml
```
![](https://github.com/JoseFernandoMesaRiascos/ProyectoM2_JoseFernandoMesaRiascos/blob/c18daf3af378b10785d883f2ab8c27c880bf5d7d/Photos/Screenshot%202026-12-17%20053417.png)


La documentación interactiva puede consultarse mediante Swagger UI:

```text
http://localhost:3000/api-docs
```

![](https://github.com/JoseFernandoMesaRiascos/ProyectoM2_JoseFernandoMesaRiascos/blob/c18daf3af378b10785d883f2ab8c27c880bf5d7d/Photos/Screenshot%202026-12-17%20053501.png)

Desde Swagger es posible consultar los endpoints, revisar los parámetros, conocer los esquemas de datos y probar las solicitudes HTTP.

## 11. Despliegue en Railway

El proyecto está preparado para su despliegue en Railway, una plataforma que permite alojar aplicaciones Node.js y bases de datos PostgreSQL.

![](https://github.com/JoseFernandoMesaRiascos/ProyectoM2_JoseFernandoMesaRiascos/blob/c18daf3af378b10785d883f2ab8c27c880bf5d7d/Photos/Screenshot%202026-12-17%20060017.png)

### 11.1 Crear el proyecto

1. Ingresar a [Railway](https://railway.com/).
2. Iniciar sesión.
3. Crear un nuevo proyecto.
4. Conectar el repositorio de GitHub.
5. Agregar un servicio PostgreSQL.

![](https://github.com/JoseFernandoMesaRiascos/ProyectoM2_JoseFernandoMesaRiascos/blob/c18daf3af378b10785d883f2ab8c27c880bf5d7d/Photos/Screenshot%202026-12-17%20060306.png)

![](https://github.com/JoseFernandoMesaRiascos/ProyectoM2_JoseFernandoMesaRiascos/blob/c18daf3af378b10785d883f2ab8c27c880bf5d7d/Photos/Screenshot%202026-12-17%20060357.png)

![](https://github.com/JoseFernandoMesaRiascos/ProyectoM2_JoseFernandoMesaRiascos/blob/c18daf3af378b10785d883f2ab8c27c880bf5d7d/Photos/Screenshot%202026-12-17%20060453.png)

### 11.2 Configurar variables de entorno

En el servicio de la API, configurar las variables necesarias para la conexión a PostgreSQL y la ejecución del servidor.

Ejemplo:

```env
PORT=3000
DB_HOST=...
DB_PORT=...
DB_NAME=...
DB_USER=...
DB_PASSWORD=...
```

Si se utiliza `DATABASE_URL`, la aplicación debe estar preparada para leer esa variable desde `pg`.

### 11.3 Conexión interna y URL pública

Railway proporciona direcciones diferentes según el uso:

- **Internal URL:** permite la comunicación privada entre servicios dentro del proyecto Railway.
- **Public URL:** permite acceder a la API desde Internet.

La conexión a PostgreSQL debe configurarse utilizando las credenciales y direcciones proporcionadas por Railway.

### 11.4 Ejecutar el despliegue

Una vez configurado el repositorio, las variables de entorno y PostgreSQL:

1. Verificar que el comando de inicio sea `npm start`.
2. Confirmar que la API pueda conectarse a PostgreSQL.
3. Ejecutar el despliegue.
4. Consultar los registros de ejecución para verificar que el servidor inicie correctamente.
5. Probar el endpoint `/health` mediante la URL pública.

**Importante:** Las tablas y los registros iniciales deben crearse en la base de datos de producción antes de utilizar los endpoints que dependen de ellos. No ejecutar automáticamente los datos de prueba en producción.

## 12. Uso de inteligencia artificial (AI)

Durante el desarrollo del proyecto se utilizó inteligencia artificial como herramienta de apoyo técnico y aprendizaje.

Los aspectos más relevantes fueron:

- Orientación en la construcción de la arquitectura del proyecto utilizando Node.js y Express.
- Apoyo en la implementación de consultas SQL y relaciones entre tablas en PostgreSQL.
- Explicación de operaciones CRUD y conexión mediante el paquete `pg`.
- Asesoría en validaciones, middlewares y manejo centralizado de errores.
- Orientación para implementar pruebas automatizadas con Vitest y Supertest.
- Apoyo en la elaboración de documentación técnica mediante OpenAPI y README.

La inteligencia artificial se utilizó como herramienta de consulta y acompañamiento. La implementación, revisión y ejecución del código se realizaron durante el desarrollo del proyecto.

## 13. Autor

**José Fernando Mesa Riascos**

Proyecto desarrollado como ejercicio práctico de backend, enfocado en la construcción de APIs REST utilizando Node.js, Express y PostgreSQL.
