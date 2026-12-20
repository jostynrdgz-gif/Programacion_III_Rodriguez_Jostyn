# Rodriguez Blog API

**Proyecto de Programación III — Jostyn Rodríguez**

API REST desarrollada como parte de las prácticas de NestJS. El objetivo es administrar el contenido de un blog desde el servidor y almacenar los datos en PostgreSQL. El proyecto organiza las operaciones de usuarios, categorías y publicaciones en módulos independientes.

## Funcionalidades

- Registro, consulta, actualización, desactivación y eliminación de usuarios.
- Administración de categorías mediante identificadores y nombres de URL (`slug`).
- Creación y edición de publicaciones vinculadas a una categoría y, opcionalmente, a un autor.
- Validación de solicitudes con DTO y almacenamiento del hash de las contraseñas mediante bcrypt.
- Colecciones de Postman para probar las operaciones de la API.

## Herramientas

| Tecnología | Uso |
| --- | --- |
| NestJS | Servidor, controladores y servicios |
| TypeScript | Tipado y organización del código |
| TypeORM | Entidades y consultas a la base de datos |
| PostgreSQL | Almacenamiento de usuarios y contenido |
| Postman | Pruebas manuales de los endpoints |

## Instalación y configuración

Desde la raíz del repositorio, ingresar a la carpeta del proyecto e instalar las dependencias.

```bash
cd nestjs/rodriguez-blog-api
npm ci
```

Crear una base de datos local en PostgreSQL y un archivo `.env` en la carpeta de la API. Completar los valores con las credenciales de la instancia local.

```dotenv
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=tu_contrasena_local
DB_NAME=rodriguez_blog
DB_SYNCHRONIZE=true
DB_SSL=false
```

`DB_SYNCHRONIZE=true` permite crear las tablas durante las prácticas en una base de datos de desarrollo.

Iniciar el servidor con recarga automática.

```bash
npm run start:dev
```

La URL base es `http://localhost:3000/api`.

## Rutas principales

| Método | Ruta | Operación |
| --- | --- | --- |
| `GET` | `/api/users` | Listar usuarios |
| `POST` | `/api/users` | Registrar un usuario |
| `PATCH` | `/api/users/:id/desactivar` | Desactivar un usuario |
| `GET` | `/api/categories` | Listar categorías |
| `POST` | `/api/categories` | Crear una categoría |
| `GET` | `/api/categories/slug/:slug` | Buscar una categoría por slug |
| `GET` | `/api/posts` | Listar publicaciones |
| `POST` | `/api/posts` | Crear una publicación |
| `GET` | `/api/posts/slug/:slug` | Buscar una publicación por slug |

Los tres recursos también permiten consultar, editar con `PATCH` y eliminar con `DELETE` mediante su `:id`.

### Ejemplo de uso

Para crear una categoría de contenido, enviar una solicitud `POST` a `/api/categories` con el siguiente cuerpo JSON.

```json
{
  "name": "Desarrollo web",
  "description": "Apuntes y prácticas de programación"
}
```

El identificador de la categoría devuelto por la API se puede utilizar como `categoryId` al crear publicaciones.

## Pruebas con Postman

Importar las colecciones del proyecto y usar los identificadores obtenidos en las respuestas para las consultas y actualizaciones.

- [Usuarios](docs/postman/users.postman_collection.json)
- [Categorías](docs/postman/categories.postman_collection.json)
- [Publicaciones](docs/postman/posts.postman_collection.json)

Para ejecutar las pruebas unitarias y compilar el proyecto:

```bash
npm test -- --runInBand
npm run build
```

## Organización del código

```text
src/
├── users/       Gestión de usuarios y contraseñas
├── categories/  Categorías del contenido
├── posts/       Publicaciones y relaciones
├── auth/        Módulo base para autenticación
├── app.module.ts
└── main.ts
```

El módulo de autenticación sirve como punto de partida para futuras prácticas. Actualmente las operaciones de la API se enfocan en el CRUD, las relaciones entre entidades y la validación de datos.
