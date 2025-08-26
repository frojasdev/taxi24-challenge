# 🚕 Taxi24 Challenge - API de Gestión de Taxis

Una API REST completa para la gestión de conductores, pasajeros, viajes y facturas, construida con NestJS, TypeScript, Prisma y PostgreSQL.

## 📋 Descripción

Taxi24 es una startup que proporciona APIs de marca blanca para que otras compañías gestionen su flota de taxis. Esta implementación incluye:

- **Gestión de conductores** con ubicación geográfica
- **Gestión de pasajeros** 
- **Sistema de viajes** con asignación de conductores
- **Generación de facturas** al completar viajes

## 📋 Endpoints Implementados

### 🚗 Conductores
- `GET /drivers` - Obtener todos los conductores
- `GET /drivers/available` - Obtener conductores disponibles
- `GET /drivers/nearby?lat={lat}&lng={lng}&radius={radius}` - Conductores en radio específico
- `GET /drivers/:id` - Obtener conductor por ID

### 👥 Pasajeros  
- `GET /passengers` - Obtener todos los pasajeros
- `GET /passengers/:id` - Obtener pasajero por ID
- `GET /passengers/:id/nearest-drivers?lat={lat}&lng={lng}&limit={limit}` - Conductores más cercanos

### 🚕 Viajes
- `POST /trips` - Crear viaje (asigna conductor automáticamente)
- `GET /trips/active` - Obtener viajes activos
- `PUT /trips/:id/complete` - Completar viaje

### 🧾 Facturas
- `POST /invoices/generate` - Generar factura para viaje completado

## 🛠️ Requisitos Previos

- **Node.js** 18.x o superior
- **npm** o **yarn**
- **PostgreSQL** 12.x o superior
- **Git**

## 📦 Instalación

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd taxi24-challenge
```

### 2. Instalar dependencias
```bash
npm install
# o
yarn install
```

### 3. Levantar PostgreSQL con Docker Compose
```bash
# Ejecutar PostgreSQL con Docker Compose
docker-compose up -d postgres

# Verificar que esté corriendo
docker-compose ps

# Ver logs si hay problemas
docker-compose logs postgres

# Para detener (cuando termines de trabajar)
docker-compose down
```

### 4. Configurar variables de entorno
Crear archivo `.env` en la raíz del proyecto:

```env
# Base de datos -> credenciales del docker-compose
DATABASE_URL="postgresql://taxi24_user:taxi24_pass@localhost:5432/taxi24_db?schema=public"

# Puerto de la aplicación
PORT=3000

# Entorno
NODE_ENV=development
```
### 5. Ejecutar migraciones de base de datos
```bash
# Generar y ejecutar migraciones de Prisma
npx prisma migrate dev --name init

# Generar cliente de Prisma
npx prisma generate
```

### 6. Ejecutar seed de datos
```bash
# Poblar la base de datos con datos de ejemplo
npx prisma db seed
```

### 7. Abrir Prisma Studio (Opcional)
```bash
# Abrir interfaz web para gestionar la base de datos
npx prisma studio
```
**Prisma Studio** se abrirá en el navegador (http://localhost:5555) donde se puede:
- Ver todas las tablas y datos
- Editar registros directamente
- Filtrar y buscar información
- Ver relaciones entre entidades

## 🚀 Ejecutar la aplicación

### Desarrollo
```bash
# Modo desarrollo con hot reload
npm run start:dev
```

## 🧪 Probar la API

### 1. Colección de Postman
Para facilitar las pruebas, importa el archivo `Taxi24.postman_collection.json` en Postman. Esta colección incluye:

- **🚗 Conductores**: Todos los endpoints de conductores
- **👥 Pasajeros**: Endpoints de pasajeros y búsqueda de conductores cercanos
- **🚕 Viajes**: Creación, consulta y finalización de viajes
- **🧾 Facturas**: Generación de facturas
- **🏠 API Info**: Información general de la API

**Variables predefinidas:**
- `{{base_url}}`: http://localhost:3000
- `{{driver_id}}`, `{{passenger_id}}`, `{{trip_id}}`: IDs de ejemplo

## 📁 Estructura del Proyecto

```
taxi24-challenge/
├── src/
│   ├── application/         # Casos de uso (lógica de negocio)
│   ├── domain/              # Entidades y reglas del dominio
│   ├── infrastructure/      # Base de datos, repositorios
│   ├── presentation/        # Controladores y módulos
│   └── shared/              # DTOs, validaciones, filtros
├── prisma/                  # Schema y migraciones de BD
├── .env                     # Variables de entorno
├── package.json             # Dependencias del proyecto
├── Taxi24.postman_collection.json  # Colección de Postman para pruebas
├── docker-compose.yml       # Configuración de PostgreSQL con Docker
└── README.md                # Este archivo
```

## 🐛 Solución de Problemas

### Errores de Prisma
```bash
# Regenerar cliente de Prisma
npx prisma generate

# Resetear base de datos (Borra todos los datos y vuelvo a insertar el seed)
npx prisma migrate reset

# Abrir Prisma Studio para inspeccionar datos
npx prisma studio
```