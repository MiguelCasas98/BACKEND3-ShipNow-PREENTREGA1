# ShipNow - Backend 3 - Preentrega 1

## Descripción

ShipNow es una API REST desarrollada con Node.js, Express y MongoDB.

Este proyecto corresponde a la primera preentrega del Módulo 1 de Backend 3.

El objetivo es construir una API inicial desde cero, aplicando una arquitectura profesional de tres capas:

- Controller
- Service
- Repository

La aplicación permite registrar y consultar productos y usuarios, utilizando MongoDB como base de datos.

---

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- JavaScript ES Modules
- Postman

---

## Arquitectura del proyecto

La aplicación implementa el siguiente flujo de dependencias:

Controller → Service → Repository → MongoDB

### Controller

Gestiona las peticiones HTTP mediante los objetos req y res.

Sus responsabilidades son:

- Recibir las solicitudes.
- Invocar los métodos del Service.
- Devolver respuestas JSON.
- Gestionar los códigos de estado HTTP.

Los Controllers no acceden directamente a MongoDB.

### Service

Contiene la lógica de negocio de la aplicación.

Sus responsabilidades son:

- Validar los datos recibidos.
- Aplicar las reglas de negocio.
- Comprobar la existencia de registros.
- Gestionar errores de negocio.
- Comunicarse con el Repository.

### Repository

Centraliza las operaciones de acceso a datos mediante Mongoose.

Sus responsabilidades son:

- Consultar documentos.
- Buscar registros por identificador.
- Aplicar filtros de consulta.
- Seleccionar los campos devueltos.
- Crear documentos en MongoDB.

Esta separación facilita el mantenimiento, la organización y la escalabilidad del proyecto.

---

## Estructura de carpetas

```text
BACKEND3-ShipNow-PREENTREGA1/
│
├── src/
│   ├── config/
│   │   └── env.config.js
│   │
│   ├── constants/
│   │   └── index.js
│   │
│   ├── controllers/
│   │   ├── ProductController.js
│   │   └── UserController.js
│   │
│   ├── models/
│   │   ├── Product.js
│   │   └── User.js
│   │
│   ├── repositories/
│   │   ├── ProductRepository.js
│   │   └── UserRepository.js
│   │
│   ├── routes/
│   │   ├── product.routes.js
│   │   └── user.routes.js
│   │
│   ├── services/
│   │   ├── ProductService.js
│   │   └── UserService.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Instalación

### 1. Clonar el repositorio

Clonar el repositorio desde GitHub y acceder a la carpeta del proyecto.

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto utilizando como referencia `.env.example`.

Variables necesarias:

```dotenv
PORT=8080
MONGODB_URI=mongodb+srv://USUARIO:CONTRASENA@HOST/shipnow
NODE_ENV=development
```

Reemplazar los datos de ejemplo por las credenciales reales de MongoDB Atlas.

El archivo `.env` está excluido del repositorio mediante `.gitignore`.

### 4. Iniciar el servidor

Para iniciar normalmente:

```bash
npm start
```

Para ejecutar en modo desarrollo:

```bash
npm run dev
```

La aplicación utiliza el puerto configurado en `.env`.

---

## Validación de variables de entorno

La configuración se encuentra centralizada en:

`src/config/env.config.js`

Se validan las siguientes variables:

- PORT
- MONGODB_URI
- NODE_ENV

Si falta una variable obligatoria, la aplicación muestra un error descriptivo y detiene su ejecución.

También se valida que PORT sea un número entero dentro del rango permitido.

Las variables se exportan mediante un objeto de configuración inmutable.

---

## Constantes del dominio

Las constantes se encuentran definidas en:

`src/constants/index.js`

Se utiliza `Object.freeze()` para evitar modificaciones.

### Roles de usuarios

- ADMIN
- USER

### Estados de productos

- AVAILABLE
- OUT_OF_STOCK

El estado inicial de un producto se determina según su stock al momento de crearlo.

---

## Endpoints de productos

Ruta base:

`/api/products`

### GET /api/products

Obtiene todos los productos registrados.

Respuesta exitosa:

**200 OK**

### GET /api/products/:id

Obtiene un producto mediante su identificador.

Respuestas:

- 200 OK: producto encontrado.
- 404 Not Found: producto inexistente.

### POST /api/products

Registra un producto nuevo.

Ejemplo de solicitud:

```json
{
  "name": "Notebook Lenovo",
  "description": "Notebook de prueba para ShipNow",
  "price": 850000,
  "stock": 5
}
```

Validaciones:

- Nombre obligatorio.
- Precio numérico mayor o igual a cero.
- Stock entero mayor o igual a cero.
- Estado asignado automáticamente según el stock.

Respuesta exitosa:

**201 Created**

---

## Endpoints de usuarios

Ruta base:

`/api/users`

### GET /api/users

Obtiene todos los usuarios registrados.

Respuesta exitosa:

**200 OK**

### GET /api/users/:id

Obtiene un usuario mediante su identificador.

Respuestas:

- 200 OK: usuario encontrado.
- 400 Bad Request: identificador inválido.
- 404 Not Found: usuario inexistente.

### POST /api/users

Registra un usuario nuevo.

Ejemplo de solicitud:

```json
{
  "name": "Usuario Prueba",
  "email": "usuario.shipnow@example.com"
}
```

Validaciones:

- Nombre obligatorio.
- Correo electrónico obligatorio.
- Formato de correo válido.
- Verificación de correo previamente registrado.
- Asignación automática del rol USER.

Respuestas:

- 201 Created: usuario creado.
- 400 Bad Request: datos inválidos.
- 409 Conflict: correo electrónico ya registrado.

---

## Separación entre Service y Repository

Se decidió separar las responsabilidades para evitar que la lógica de negocio dependa directamente de MongoDB.

Por ejemplo, al crear un producto:

1. ProductController recibe la petición HTTP.
2. ProductService valida el nombre, precio y stock.
3. ProductService determina el estado del producto.
4. ProductRepository guarda el documento mediante Mongoose.
5. ProductController devuelve la respuesta HTTP.

En el caso de los usuarios, UserService valida los datos y comprueba que el correo electrónico no esté registrado.

UserRepository se encarga de ejecutar las consultas correspondientes.

Los Repositories también encapsulan filtros y proyecciones para controlar el acceso a los datos.

---

## Pruebas con Postman

La API permite comprobar las operaciones de Products y Users mediante Postman.

### Productos

- GET para listar productos.
- GET por identificador.
- POST para registrar productos.

### Usuarios

- GET para listar usuarios.
- GET por identificador.
- POST para registrar usuarios.
- Validación de correos duplicados.
- Validación de identificadores incorrectos.

---

## Seguridad y configuración

El proyecto incorpora las siguientes medidas:

- Exclusión de `.env` mediante `.gitignore`.
- Archivo `.env.example` sin credenciales.
- Validación de variables obligatorias.
- Centralización de constantes.
- Separación entre lógica HTTP, negocio y persistencia.
- Uso de Mongoose para definir los esquemas y acceder a MongoDB.

---

## Autor

Miguel Casas

Proyecto académico desarrollado para Backend 3.

**Preentrega 1 - Módulo 1: Estructura profesional de ShipNow**