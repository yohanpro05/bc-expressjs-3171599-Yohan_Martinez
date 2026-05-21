# Ferretería API — Validación y Manejo Global de Errores (Semana 04)

Este proyecto consiste en el desarrollo de una API REST robusta para la gestión del inventario de una **Ferretería (`Products`)**, construida sobre **Node.js, Express y TypeScript**. El enfoque principal de esta semana ha sido blindar la aplicación mediante la validación estricta de datos en la capa HTTP utilizando **Zod**, y centralizar la captura de excepciones mediante un **Middleware Global de Errores** acoplado a un sistema de bitácoras profesional con **Winston y Morgan**.

---

## Tecnologías y Herramientas Utilizadas

- **Runtime:** Node.js (v20+)
- **Lenguaje:** TypeScript
- **Framework:** Express.js
- **Validación de Datos:** Zod
- **Registro de Logs (Logging):** Winston & Morgan
- **Gestor de Paquetes:** pnpm

---

## Arquitectura y Estructura del Proyecto

La aplicación sigue un flujo arquitectónico desacoplado y en capas, garantizando que cada componente tenga una única responsabilidad:

```text
src/
├── config/          # Configuración del Logger (Winston + Morgan Stream)
├── controllers/     # Capa HTTP (Controladores ultra-delgados, parseo de req/res)
├── errors/          # Clases personalizadas de excepciones (AppError)
├── middlewares/     # Interceptores globales (errorHandler de 4 params, notFound)
├── repositories/    # Capa de Acceso a Datos (Operaciones asíncronas en memoria)
├── schemas/         # Esquemas de validación estructural con Zod
├── services/        # Capa de Lógica de Negocio (Lanza errores operacionales)
├── app.ts           # Configuración y orquestación secuencial de Express
└── server.ts        # Bootstrap y arranque del servidor local
```
## Estrategia de Validación y Manejo de Errores
Capa de Validación (Zod): Se implementaron esquemas rígidos tanto para el cuerpo de las peticiones (createProductSchema) como para la mutabilidad parcial de las actualizaciones (updateProductSchema). Adicionalmente, el parámetro de la URL (:id) se valida mediante idParamSchema para asegurar la integridad de las consultas de forma asíncrona.

Middleware Global de Errores (errorHandler): Un único punto terminal configurado con exactamente 4 parámetros encargándose de clasificar estructuralmente las excepciones:

ZodError (400): Devuelve una estructura limpia con un arreglo de los campos fallidos (issues) evitando la duplicidad de validaciones manuales.

AppError (404/409): Maneja errores operacionales controlados del negocio (ej. producto no encontrado). Registra advertencias en consola mediante logger.warn().

Error Genérico (500): Captura fallos catastróficos o no controlados del sistema usando logger.error(). Oculta el stack trace en producción para proteger la infraestructura.

## Evidencias de Pruebas (Thunder Client / Postman)
A continuación se adjuntan las capturas de pantalla que validan el correcto funcionamiento de las restricciones del servidor y el comportamiento de las respuestas JSON con sus respectivos códigos de estado HTTP.

### 1. Petición POST con Cuerpo Inválido (400 Bad Request)
![Descripción: Validación estructural fallida capturada por Zod al enviar tipos incorrectos, valores negativos o campos ausentes.](../../0-assets/POST_body_invalidado.png)

### 2. Petición GET con parámetro ID no numérico (400 Bad Request)
Descripción: Control preventivo en el controlador que bloquea solicitudes con identificadores alfanuméricos inválidos antes de impactar las capas inferiores.![alt text](../../0-assets/GET_no_numerico.png)

### 3. Petición GET con ID Inexistente (404 Not Found Controlado)
Descripción: Excepción de negocio AppError arrojada desde la capa de servicios e interceptada por el manejador global, disparando un log de tipo warn en consola.![alt text](../../0-assets/GET_ruta_inexistente.png)


### 4. Petición GET a una Ruta No Registrada (404 Fallback)
Descripción: Intercepción limpia realizada por el middleware notFound que evita el renderizado de la plantilla HTML por defecto de Express.![alt text](../../0-assets/GET_ruta_inexistente.png)


### 5. Petición GET de Listado con Paginación (200 OK)
Descripción: Flujo exitoso que demuestra el cálculo correcto del desplazamiento (offset) y el retorno de metadatos de paginación estructurados. ![alt text](../../0-assets/GET_listado_paginacion.png)


### Instrucciones de Ejecución

Instalar Dependencias:

```Bash
pnpm install
```

Iniciar el Servidor en Modo de Desarrollo:

```Bash
pnpm dev
```

Compilar el Proyecto (Producción):

```Bash
pnpm build
```