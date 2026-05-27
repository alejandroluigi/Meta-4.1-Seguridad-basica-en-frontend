# Sistema de Gestión de Tareas Seguras

Proyecto desarrollado con:

- Backend: Node.js + Express + Sequelize + MySQL
- Frontend: Vue 3 + Vuetify
- Seguridad:
  - JWT Authentication
  - BCrypt
  - Cookies HttpOnly
  - CSRF Token
  - HTTPS/TLS
  - Roles y permisos
  - Middleware de autenticación
  - Middleware de autorización ADMIN
- Testing:
  - Playwright

---

# Características

- CRUD de usuarios
- CRUD de tareas
- CRUD de tags
- Relación tareas-tags
- Relación personas-tareas
- Búsquedas avanzadas
- Autenticación JWT
- Login con gmail y contraseña
- HTTPS seguro
- Pruebas automatizadas

---

# Tecnologías

## Backend

- Node.js
- Express
- Sequelize
- MySQL
- JWT
- BCrypt
- Cookies

## Frontend

- Vue 3
- Vuetify
- Axios

## Testing

- Playwright

---

# Instalación

## 1. Clonar repositorio

### Backend

```bash
git clone https://github.com/alejandroluigi/Meta-3.4-servicios-de-datos-del-backend-de-Tareas.git
cd Meta-3.4-servicios-de-datos-del-backend-de-Tareas
git checkout backend
```

### Frontend

```bash
git clone https://github.com/alejandroluigi/Meta-4.1-Seguridad-basica-en-frontend.git
cd Meta-4.1-Seguridad-basica-en-frontend
git checkout frontend
```

## Configuración Backend

### Entrar al backend

cd backend

### Instalar dependencias

npm install

### Crear archivo .env

PORT=3001
JWT_SECRET=clave_super_segura
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=backend_final
DB_DIALECT=mysql
GOOGLE_CLIENT_ID=PON_AQUI_TU_CLIENT_ID_DE_googleusercontent.com
GOOGLE_CLIENT_SECRET=PON_AQUI_TU_CLIENT_SECRET_DE_GOOGLE
GOOGLE_REDIRECT_URI=https://localhost:3001/auth/google/callback

## Configuración HTTPS

### Colocar certificados:

server.cert

server.key


## Base de datos

### Crear base de datos
npx sequelize-cli db:create

en caso de existir uno, se elimina

npx sequelize-cli db:drop

y luego se crea la base de datos

### Ejecutar migraciones
npx sequelize-cli db:migrate

### Ejecutar seeders
npx sequelize-cli db:seed:all

## Ejecutar Backend
npm run dev

Servidor:

https://localhost:3001


## Configuración Frontend

### Entrar al frontend
cd frontend

### Instalar dependencias
npm install

### Ejecutar Frontend
npm run dev

Aplicación:

https://localhost:3000


# Credenciales por defecto
## Administrador
Email:
alejandro.lopez@uabc.edu.mx

Password:
Luig100

## Usuario normal
Email:
omar.lopez@uabc.edu.mx

Password:
Y05h1you

# Endpoints API

# Autenticación

## Registrar usuario

### POST `/auth/register`

Crea un nuevo usuario.

### Body

```json
{
  "nombre": "Juan",
  "email": "juan@test.com",
  "password": "123456"
}
```

### Respuesta

```json
{
  "id": 1,
  "nombre": "Juan",
  "email": "juan@test.com"
}
```

---

## Login

### POST `/auth/login`

Inicia sesión y genera cookies JWT + CSRF.

### Body

```json
{
  "email": "admin@test.com",
  "password": "123456"
}
```

### Respuesta

```json
{
  "ok": true
}
```

---

## Logout

### POST `/auth/logout`

Cerrar sesión.

---

## Usuario autenticado

### GET `/auth/me`

Obtiene información del usuario autenticado.

---

# Personas

## Obtener personas

### GET `/personas`

---

## Obtener persona por ID

### GET `/personas/:id`

---

## Crear persona

### POST `/personas`

### Body

```json
{
  "nombre": "Carlos",
  "email": "carlos@test.com"
}
```

---

## Actualizar persona

### PUT `/personas/:id`

---

## Eliminar persona

### DELETE `/personas/:id`

---

## Buscar personas

### GET `/personas/buscar/:texto`

Ejemplo:

```bash
/personas/buscar/juan
```

---

## Asignar tarea a persona

### POST `/personas/:personaId/tareas/:tareaId`

---

## Quitar tarea de persona

### DELETE `/personas/:personaId/tareas/:tareaId`

---

## Obtener tareas de persona

### GET `/personas/:id/tareas`

---

## Obtener tags de persona

### GET `/personas/:id/tags`

---

# Tareas

## Obtener tareas

### GET `/tareas`

---

## Obtener tarea por ID

### GET `/tareas/:id`

---

## Crear tarea

### POST `/tareas`

### Body

```json
{
  "titulo": "Programar frontend",
  "completada": false
}
```

---

## Actualizar tarea

### PUT `/tareas/:id`

---

## Eliminar tarea

### DELETE `/tareas/:id`

---

## Buscar tareas

### GET `/tareas/buscar/:texto`

---

## Agregar tag a tarea

### POST `/tareas/:tareaId/tags/:tagId`

---

## Quitar tag de tarea

### DELETE `/tareas/:tareaId/tags/:tagId`

---

## Obtener tags de tarea

### GET `/tareas/:id/tags`

---

## Obtener persona de tarea

### GET `/tareas/:id/persona`

---

## Buscar tareas por tags

### POST `/tareas/buscar-tags`

### Body

```json
{
  "tags": ["computacion", "frontend"]
}
```

---

## Buscar tareas por tags (ADMIN)

### POST `/tareas/admin/buscar-tags`

### Body

```json
{
  "tags": "computacion"
}
```

---

# Tags

## Obtener tags

### GET `/tags`

---

## Obtener todos los tags

### GET `/tags/todos`

---

## Obtener tag por ID

### GET `/tags/:id`

---

## Crear tag

### POST `/tags`

### Body

```json
{
  "nombre": "frontend"
}
```

---

## Actualizar tag

### PUT `/tags/:id`

---

## Eliminar tag

### DELETE `/tags/:id`

---

## Obtener personas relacionadas a tag

### GET `/tags/:id/personas`

---

## Obtener tareas relacionadas a tag

### GET `/tags/:id/tareas`

---

## Buscar tags por usuarios (ADMIN)

### POST `/tags/buscar-usuarios`

### Body

```json
{
  "usuarios": [
    "omar.lopez@uabc.edu.mx"
  ]
}
```

---

## Obtener tags de un usuario

### GET `/tags/usuario/:usuarioId`

---

# Usuarios (ADMIN)

## Obtener usuarios

### GET `/usuarios`

---

## Obtener usuario por ID

### GET `/usuarios/:id`

---

## Actualizar usuario

### PUT `/usuarios/:id`

---

## Eliminar usuario

### DELETE `/usuarios/:id`

---

## Activar usuario

### PATCH `/usuarios/:id/activar`

---

## Desactivar usuario

### PATCH `/usuarios/:id/desactivar`

---

## Buscar usuarios por tags

### POST `/usuarios/buscar-tags`

### Body

```json
{
  "tags": [
    "computacion",
    "frontend"
  ]
}
```
---
# Ejecutar pruebas Playwright

npx playwright test

## Abrir reporte
npx playwright show-report

En caso de que no funcione, ejecutar los 6 test de manera manual y en orden de numero.