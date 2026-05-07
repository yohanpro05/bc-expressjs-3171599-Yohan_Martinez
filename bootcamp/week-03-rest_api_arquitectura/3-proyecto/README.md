# 🛠️ Ferretería API - Proyecto Semana 03

API REST construida con **Node.js, Express y TypeScript**, implementando una **Arquitectura en 4 Capas**.

## 🏗️ Estructura del Proyecto
- **Routes**: Mapeo de endpoints.
- **Controllers**: Manejo de entrada/salida HTTP.
- **Services**: Lógica de negocio y paginación.
- **Repositories**: Gestión de persistencia de datos (In-memory).

## 📋 Dominio: Ferretería
Recurso principal: `Products`

### Campos del Producto
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | `number` | Identificador único autoincremental |
| `name` | `string` | Nombre del artículo |
| `description`| `string` | Detalles técnicos |
| `price` | `number` | Precio unitario |
| `stock` | `number` | Unidades disponibles |
| `category` | `string` | herramientas, pinturas, electricidad, plomeria |
| `active` | `boolean` | Estado del catálogo |

## 🚀 Endpoints Principales
- `GET /api/v1/products?page=1&limit=5` -> Lista paginada.
- `POST /api/v1/products` -> Crea un nuevo producto.
- `GET /api/v1/products/:id` -> Detalle de un producto.