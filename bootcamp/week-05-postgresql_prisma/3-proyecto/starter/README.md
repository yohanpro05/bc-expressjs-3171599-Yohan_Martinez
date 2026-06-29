# Ferretería API — PostgreSQL + Prisma ORM

## Descripción del dominio

API REST para la gestión de productos de una **ferretería**. Permite administrar el catálogo de productos organizados por categorías, con operaciones CRUD completas, paginación y manejo de errores de base de datos.

| Recurso principal | Recurso secundario |
|-------------------|-------------------|
| Product           | Category          |

## Diagrama de entidades

```mermaid
erDiagram
    Category {
        int id PK
        string name UK
        string description
        datetime createdAt
    }

    Product {
        int id PK
        string name
        string description
        float price
        int stock
        string sku UK
        int categoryId FK
        boolean active
        datetime createdAt
        datetime updatedAt
    }

    Category ||--o{ Product : "tiene"
```

**Relación**: Una `Category` puede tener muchos `Product`, pero un `Product` pertenece a una sola `Category` (opcional, 1:N).

## Endpoints

### Productos (`/api/v1/products`)

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| GET | `/api/v1/products` | Listado paginado | 200 |
| GET | `/api/v1/products/:id` | Detalle con categoría | 200 / 404 |
| POST | `/api/v1/products` | Crear producto | 201 / 400 / 409 |
| PUT | `/api/v1/products/:id` | Actualizar producto | 200 / 404 |
| DELETE | `/api/v1/products/:id` | Eliminar producto | 204 / 404 |

#### GET /api/v1/products?page=1&limit=3

**Response** `200 OK`
```json
{
  "data": [
    {
      "id": 1,
      "name": "Martillo de Uña 16oz",
      "description": "Martillo de acero forjado con mango de fibra",
      "price": 15.99,
      "stock": 40,
      "sku": "FER-HM-001",
      "active": true,
      "createdAt": "2026-06-28T12:00:00.000Z",
      "updatedAt": "2026-06-28T12:00:00.000Z",
      "category": {
        "id": 1,
        "name": "Herramientas Manuales",
        "description": "Martillos, destornilladores, llaves, etc.",
        "createdAt": "2026-06-28T12:00:00.000Z"
      }
    }
  ],
  "total": 8,
  "page": 1,
  "limit": 3
}
```

#### GET /api/v1/products/999

**Response** `404 Not Found`
```json
{
  "status": "error",
  "message": "Producto no encontrado"
}
```

#### POST /api/v1/products

**Request**
```json
{
  "name": "Taladro Percutor",
  "description": "Taladro eléctrico 600W",
  "price": 79.99,
  "stock": 15,
  "sku": "FER-HM-003",
  "categoryId": 1
}
```

**Response** `201 Created`
```json
{
  "id": 9,
  "name": "Taladro Percutor",
  "description": "Taladro eléctrico 600W",
  "price": 79.99,
  "stock": 15,
  "sku": "FER-HM-003",
  "active": true,
  "categoryId": 1,
  "createdAt": "2026-06-28T12:00:00.000Z",
  "updatedAt": "2026-06-28T12:00:00.000Z"
}
```

#### POST /api/v1/products (SKU duplicado)

**Response** `409 Conflict`
```json
{
  "status": "error",
  "message": "El SKU ya existe"
}
```

#### PUT /api/v1/products/1

**Request**
```json
{
  "price": 18.50,
  "stock": 35
}
```

**Response** `200 OK`
```json
{
  "id": 1,
  "name": "Martillo de Uña 16oz",
  "price": 18.50,
  "stock": 35,
  "sku": "FER-HM-001",
  "active": true,
  "categoryId": 1,
  "createdAt": "2026-06-28T12:00:00.000Z",
  "updatedAt": "2026-06-28T12:00:00.000Z"
}
```

#### DELETE /api/v1/products/1

**Response** `204 No Content`

### Categorías (`/api/v1/categories`)

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| GET | `/api/v1/categories` | Listar todas con productos | 200 |
| GET | `/api/v1/categories/:id` | Detalle con productos | 200 / 404 |
| POST | `/api/v1/categories` | Crear categoría | 201 / 400 / 409 |
| PUT | `/api/v1/categories/:id` | Actualizar | 200 / 404 |
| DELETE | `/api/v1/categories/:id` | Eliminar | 204 / 404 / 400 |

## Manejo de errores Prisma

| Código Prisma | Significado | HTTP Status |
|---------------|-------------|-------------|
| P2002 | Violación de restricción UNIQUE | 409 Conflict |
| P2025 | Registro no encontrado | 404 Not Found |
| P2003 | Violación de FK (categoría con productos) | 400 Bad Request |

## Logs del seed

```
🌱 Iniciando seed de Ferretería...
✅ Seed completo: 8 productos creados
```

## Screenshots

> *(Pendiente — agregar capturas de Postman/Thunder Client con los 5 endpoints y errores controlados)*

## Iniciar el proyecto

```bash
docker compose up -d
pnpm install
cp .env.example .env
pnpm dlx prisma migrate dev --name init
pnpm dlx prisma db seed
pnpm dev
```
