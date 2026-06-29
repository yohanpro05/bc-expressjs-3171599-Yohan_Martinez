# Ferretería API — Autenticación JWT

API REST con autenticación JWT completa (access + refresh tokens en cookies HttpOnly) para la gestión de productos de una **ferretería**.

## Dominio

| Entidad | Descripción |
|---------|-------------|
| User | Usuarios del sistema (registro, login, roles) |
| Product | Productos de ferretería (protegido por auth) |

## Setup

```bash
cp .env.example .env
# Edita JWT_ACCESS_SECRET y JWT_REFRESH_SECRET con: openssl rand -base64 64
docker compose up -d
pnpm install
pnpm seed
pnpm dev
```

### Credenciales de prueba (seed)

| Email | Contraseña | Rol |
|-------|-----------|-----|
| admin@ferreteria.com | Test1234 | admin |

## Endpoints

### Autenticación (`/api/v1/auth`)

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/v1/auth/register` | ❌ | Registrar nuevo usuario |
| POST | `/api/v1/auth/login` | ❌ | Login (setea cookies HttpOnly) |
| GET | `/api/v1/auth/me` | ✅ | Perfil del usuario autenticado |
| POST | `/api/v1/auth/refresh` | ❌ | Renovar access token con refresh token |
| POST | `/api/v1/auth/logout` | ✅ | Cerrar sesión (invalida refresh token) |

#### POST /api/v1/auth/register

**Request**
```json
{
  "email": "user@example.com",
  "password": "MiPassword1",
  "name": "Usuario Ejemplo"
}
```

**Response** `201 Created`
```json
{
  "id": "abc...",
  "email": "user@example.com",
  "name": "Usuario Ejemplo",
  "role": "user"
}
```

#### POST /api/v1/auth/login

**Request**
```json
{
  "email": "admin@ferreteria.com",
  "password": "Test1234"
}
```

**Response** `200 OK` (setea cookies `accessToken` + `refreshToken` HttpOnly)
```json
{
  "message": "Login exitoso"
}
```

### Productos (`/api/v1/products`) — todas requieren auth

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/products` | Listar todos los productos |
| GET | `/api/v1/products/:id` | Obtener producto por ID |
| POST | `/api/v1/products` | Crear producto |
| PATCH | `/api/v1/products/:id` | Actualizar producto parcialmente |
| DELETE | `/api/v1/products/:id` | Eliminar producto |

#### POST /api/v1/products

**Request**
```json
{
  "name": "Taladro Percutor",
  "description": "Taladro eléctrico 600W",
  "price": 79.99,
  "stock": 15,
  "sku": "FER-HM-010",
  "category": "Herramientas Eléctricas"
}
```

**Response** `201 Created`
```json
{
  "_id": "abc...",
  "name": "Taladro Percutor",
  "price": 79.99,
  "stock": 15,
  "sku": "FER-HM-010",
  "category": "Herramientas Eléctricas",
  "active": true,
  "createdBy": "userId..."
}
```

#### GET /api/v1/products

**Response** `200 OK`
```json
[
  {
    "_id": "abc...",
    "name": "Martillo de Uña 16oz",
    "price": 15.99,
    "stock": 40,
    "sku": "FER-HM-001",
    "category": "Herramientas Manuales",
    "active": true
  }
]
```

## Manejo de errores

| Código | Significado |
|--------|-------------|
| 400 | Datos inválidos (Zod validation) |
| 401 | No autenticado / Token inválido o expirado |
| 404 | Recurso no encontrado |
| 409 | Conflicto (SKU duplicado) |
| 500 | Error interno del servidor |

## Criterios de seguridad implementados

- Contraseñas hasheadas con bcrypt (salt rounds 10)
- JWT_ACCESS_SECRET ≠ JWT_REFRESH_SECRET
- Access token: 15 min expiración
- Refresh token: 7 días expiración, almacenado como hash en DB
- Rotación de refresh token en cada `/refresh`
- Cookies HttpOnly (nunca en localStorage)
- Mismo mensaje para email no encontrado y contraseña incorrecta (previene user enumeration)

## Screenshots

### Autenticación
| # | Screenshot | Descripción |
|---|-----------|-------------|
| 1 | `screenshots/auth-register.png` | POST register → 201 |
| 2 | `screenshots/auth-login.png` | POST login → 200 (cookies en respuesta) |
| 3 | `screenshots/auth-me.png` | GET /me → 200 con datos del usuario |
| 4 | `screenshots/auth-refresh.png` | POST /refresh → 200 (nuevas cookies) |
| 5 | `screenshots/auth-logout.png` | POST /logout → 200 |

### Productos (CRUD)
| # | Screenshot | Descripción |
|---|-----------|-------------|
| 6 | `screenshots/products-get-all.png` | GET productos → 200 |
| 7 | `screenshots/products-get-by-id.png` | GET producto by id → 200 |
| 8 | `screenshots/products-post-201.png` | POST crear producto → 201 |
| 9 | `screenshots/products-patch-200.png` | PATCH actualizar producto → 200 |
| 10 | `screenshots/products-delete-204.png` | DELETE producto → 204 |

### Errores
| # | Screenshot | Descripción |
|---|-----------|-------------|
| 11 | `screenshots/error-401-no-token.png` | GET productos sin cookie → 401 |
| 12 | `screenshots/error-409-duplicate.png` | POST producto con SKU duplicado → 409 |
| 13 | `screenshots/error-400-validation.png` | POST producto con datos inválidos → 400 |
| 14 | `screenshots/error-404-not-found.png` | GET / DELETE producto inexistente → 404 |
| 15 | `screenshots/error-401-after-logout.png` | POST /refresh después de logout → 401 |
