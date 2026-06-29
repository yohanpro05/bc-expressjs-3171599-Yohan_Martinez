# Ferretería API — MongoDB + Mongoose

## Descripción del dominio

API REST para la gestión de productos de una **ferretería**. Los datos se almacenan en MongoDB con Mongoose ODM, usando documentos con referencias (`ObjectId`) y `populate()`.

| Entidad principal | Entidad secundaria |
|-------------------|-------------------|
| Product           | Category          |

## Diagrama de entidades

```mermaid
erDiagram
    Category {
        ObjectId id PK
        string name UK
        string description
        createdAt createdAt
        updatedAt updatedAt
    }

    Product {
        ObjectId id PK
        string name
        string description
        float price
        int stock
        string sku UK
        ObjectId category FK
        boolean active
        createdAt createdAt
        updatedAt updatedAt
    }

    Category ||--o{ Product : "referencia"
```

**Relación**: `Product` contiene un campo `category` de tipo `ObjectId` que referencia a la colección `Category`. Se usa `populate()` para obtener los datos completos de la categoría en las consultas.

## Endpoints

### Productos (`/api/v1/products`)

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| GET | `/api/v1/products?page=1&limit=10&search=` | Listado paginado con categoría populada | 200 |
| GET | `/api/v1/products/:id` | Detalle con categoría populada | 200 / 404 / 400 |
| POST | `/api/v1/products` | Crear producto | 201 / 400 / 409 |
| PUT | `/api/v1/products/:id` | Actualizar producto | 200 / 404 / 400 |
| DELETE | `/api/v1/products/:id` | Eliminar producto | 204 / 404 / 400 |

#### GET /api/v1/products?page=1&limit=3

**Response** `200 OK`
```json
{
  "data": [
    {
      "_id": "abc...",
      "name": "Martillo de Uña 16oz",
      "price": 15.99,
      "stock": 40,
      "sku": "FER-HM-001",
      "category": {
        "_id": "def...",
        "name": "Herramientas Manuales",
        "description": "Martillos, destornilladores, llaves, etc."
      },
      "active": true
    }
  ],
  "total": 8,
  "page": 1,
  "totalPages": 3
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
  "category": "ID_DE_CATEGORIA_AQUI"
}
```

**Response** `201 Created`
```json
{
  "_id": "abc...",
  "name": "Taladro Percutor",
  "price": 79.99,
  "stock": 15,
  "sku": "FER-HM-003",
  "category": "ID_DE_CATEGORIA_AQUI",
  "active": true
}
```

### Categorías (`/api/v1/categories`)

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| GET | `/api/v1/categories` | Listar todas | 200 |
| GET | `/api/v1/categories/:id` | Detalle | 200 / 404 / 400 |
| POST | `/api/v1/categories` | Crear | 201 / 400 / 409 |
| PUT | `/api/v1/categories/:id` | Actualizar | 200 / 404 / 400 |
| DELETE | `/api/v1/categories/:id` | Eliminar | 204 / 404 / 400 |

## Manejo de errores

| Error | Significado | HTTP Status |
|-------|-------------|-------------|
| 11000 | Violación de campo único (SKU o nombre de categoría) | 409 Conflict |
| CastError | ID de MongoDB inválido | 400 Bad Request |
| null | Documento no encontrado | 404 Not Found |

## Iniciar el proyecto

```bash
docker compose up -d
pnpm install
cp .env.example .env
pnpm seed
pnpm dev
```

## Screenshots

### Categorías
![GET listar categorías](screenshots/01-categories-get-all.png)
![GET categoría por id](screenshots/02-categories-get-by-id.png)
![POST crear categoría](screenshots/03-categories-post-201.png)
![POST crear categoría duplicada](screenshots/04-categories-post-409.png)

### Productos
![GET listar productos paginado](screenshots/05-products-get-all-paginated.png)
![GET producto por id con populate](screenshots/06-products-get-by-id.png)
![POST crear producto](screenshots/07-products-post-201.png)
![POST producto SKU duplicado](screenshots/08-products-post-409.png)
![GET producto id inválido](screenshots/09-products-get-400.png)
![DELETE producto](screenshots/10-products-delete-204.png)
