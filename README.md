# 🏠 Real Estate API

API REST desarrollada con Node.js, Express, PostgreSQL, Prisma ORM y JWT para la gestión de propiedades inmobiliarias.

---

# 🚀 Tecnologías utilizadas

- Node.js
- Express.js
- PostgreSQL
- Supabase
- Prisma ORM
- JWT Authentication
- Zod Validation
- Nodemon

---

# 📦 Instalación del proyecto

## 1. Clonar repositorio

```bash
git clone https://github.com/TU-USUARIO/real-estate-api.git
```

## 2. Entrar al proyecto

```bash
cd real-estate-api
```

## 3. Instalar dependencias

```bash
npm install
```

---

# ⚙️ Variables de entorno

Crear archivo `.env`

```env
DATABASE_URL="postgresql://postgres:PASSWORD@db.xxxxxxxxx.supabase.co:5432/postgres"

JWT_SECRET="super_secret_key"

PORT=3000
```

---

# 🗄️ Base de datos

La aplicación utiliza:

- PostgreSQL
- Supabase como proveedor cloud
- Prisma ORM para acceso a datos

---

# 🔧 Prisma

## Generar cliente Prisma

```bash
npx prisma generate
```

## Ejecutar migraciones

```bash
npx prisma migrate dev --name init
```

## Abrir Prisma Studio

```bash
npx prisma studio
```

---

# ▶️ Ejecutar proyecto

## Desarrollo

```bash
npm run dev
```

Servidor:

```text
http://localhost:3000
```

---

# 🌐 Versionamiento API

Todos los endpoints usan:

```text
/api/v1
```

---

# 🔐 Autenticación JWT

## Login

### Endpoint

```http
POST /api/v1/auth/login
```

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
  "token": "JWT_TOKEN"
}
```

---

# 🛡️ Rutas protegidas

Las siguientes rutas requieren token JWT:

- POST `/api/v1/properties`
- PUT `/api/v1/properties/:id`
- DELETE `/api/v1/properties/:id`

## Header requerido

```http
Authorization: Bearer TOKEN
```

---

# 📋 Modelo Property

```json
{
  "id": 1,
  "title": "Apartamento en Medellín",
  "price": 350000000,
  "location": "El Poblado",
  "available": true,
  "createdAt": "2026-05-07"
}
```

---

# 📌 Endpoints

---

# ✅ Obtener todas las propiedades

```http
GET /api/v1/properties
```

---

# ✅ Obtener propiedad por ID

```http
GET /api/v1/properties/:id
```

---

# ✅ Crear propiedad

```http
POST /api/v1/properties
```

## Body

```json
{
  "title": "Apartamento en Medellín",
  "price": 350000000,
  "location": "El Poblado",
  "available": true
}
```

---

# ✅ Actualizar propiedad

```http
PUT /api/v1/properties/:id
```

## Body

```json
{
  "title": "Casa Moderna",
  "price": 500000000,
  "location": "Envigado",
  "available": true
}
```

---

# ✅ Eliminar propiedad

```http
DELETE /api/v1/properties/:id
```

---

# 🔎 Filtros y paginación

## Endpoint

```http
GET /api/v1/properties?location=Medellin&minPrice=100000000&maxPrice=500000000&page=1&limit=5
```

## Parámetros soportados

| Parámetro | Tipo | Descripción |
|---|---|---|
| location | string | Filtrar por ubicación |
| minPrice | number | Precio mínimo |
| maxPrice | number | Precio máximo |
| page | number | Página |
| limit | number | Cantidad por página |

---

# ✅ Respuesta paginada

```json
{
  "data": [],
  "total": 50,
  "page": 1,
  "limit": 5
}
```

---

# ✅ Validaciones implementadas

## Body

- title → requerido
- price → número
- location → requerido
- available → boolean

## Params

- id → número válido

## Query Params

- location → string
- minPrice → número
- maxPrice → número
- page → número
- limit → número

---

# ⚠️ Manejo de errores

| Código | Descripción |
|---|---|
| 400 | Validation error |
| 401 | Unauthorized |
| 404 | Resource not found |
| 500 | Internal server error |

---

# 🧱 Arquitectura del proyecto

```text
src/
  controllers/
  middlewares/
  routes/
  schemas/
  services/
  app.js
  server.js

prisma/
  schema.prisma
```

---

# 🔄 Flujo de la aplicación

```text
Route → Controller → Service → Prisma → PostgreSQL
```

---

# 🧠 Decisiones técnicas

## Prisma ORM

Se utilizó Prisma ORM para:

- Mejor organización
- Escalabilidad
- Seguridad en queries
- Integración sencilla con PostgreSQL

## Supabase

Se utilizó Supabase para:

- Base de datos PostgreSQL cloud
- Fácil configuración
- Acceso remoto

## JWT

JWT fue implementado para:

- Protección de rutas
- Autenticación stateless
- Simulación de backend real

## Zod

Se utilizó Zod para:

- Validación de body
- Validación de params
- Validación de query params

---

# 👥 Autor

Proyecto académico desarrollado para práctica Backend REST API.
