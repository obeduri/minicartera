# Mini API RESTful - Registro y Consulta de Inversiones

API RESTful para gestión de inversiones con autenticación JWT y control de acceso basado en roles.

## 🚀 Características

- ✅ Autenticación con JWT
- ✅ Control de acceso basado en roles (admin/analyst)
- ✅ CRUD completo de inversiones
- ✅ Validación de datos con Zod
- ✅ Almacenamiento en memoria
- ✅ Middlewares de autenticación y autorización
- ✅ Código organizado en capas (routes, services, validators)

## 📋 Requisitos Previos

- Node.js 20+
- pnpm (gestor de paquetes)

## 🔧 Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd minicartera
```

2. **Instalar dependencias**
```bash
pnpm install
pnpm add jsonwebtoken bcryptjs
pnpm add -D @types/jsonwebtoken @types/bcryptjs
```

3. **Iniciar el servidor de desarrollo**
```bash
pnpm dev
```

El servidor estará disponible en `http://localhost:3000`

## 👥 Usuarios Disponibles

### Admin (acceso completo)
- **Username:** `admin`
- **Password:** `1234`
- **Permisos:** Ver, crear y eliminar inversiones

### Analyst (solo lectura)
- **Username:** `analyst`
- **Password:** `1234`
- **Permisos:** Solo ver inversiones

## 📡 Endpoints

### 1. Autenticación

#### POST `/api/login`
Autenticar usuario y obtener token JWT.

**Request:**
```json
{
  "username": "admin",
  "password": "1234"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "username": "admin",
    "name": "Administrator",
    "role": "admin"
  }
}
```

**Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 2. Listar Inversiones

#### GET `/api/inversiones`
Obtener todas las inversiones (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "cliente": "Juan Pérez",
      "activo": "Apple Inc. (AAPL)",
      "monto": 50000,
      "tipo": "acciones",
      "fecha": "2024-01-15",
      "rentabilidad": 12.5
    }
  ],
  "stats": {
    "total": 4,
    "totalMonto": 255000,
    "avgRentabilidad": 12.67,
    "byType": {
      "acciones": 1,
      "bonos": 1,
      "fondos": 1,
      "criptomonedas": 1
    }
  }
}
```

**Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "No token provided. Please include Authorization header with Bearer token."
}
```

---

### 3. Crear Inversión

#### POST `/api/inversiones`
Crear nueva inversión (solo admin).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request:**
```json
{
  "cliente": "Pedro Sánchez",
  "activo": "Tesla Inc. (TSLA)",
  "monto": 45000,
  "tipo": "acciones",
  "rentabilidad": 18.5
}
```

**Tipos de inversión válidos:**
- `acciones`
- `bonos`
- `fondos`
- `criptomonedas`
- `inmobiliario`

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Investment created successfully",
  "data": [
    {
      "id": "5",
      "cliente": "Pedro Sánchez",
      "activo": "Tesla Inc. (TSLA)",
      "monto": 45000,
      "tipo": "acciones",
      "fecha": "2024-10-14",
      "rentabilidad": 18.5
    }
  ]
}
```

**Response (403 Forbidden - analyst role):**
```json
{
  "success": false,
  "message": "Access denied. Required role: admin"
}
```

**Response (400 Bad Request - validation error):**
```json
{
  "success": false,
  "message": "Validation error: Monto debe ser positivo"
}
```

---

### 4. Eliminar Inversión

#### DELETE `/api/inversiones/:id`
Eliminar inversión por ID (solo admin).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Investment deleted successfully",
  "data": {
    "id": "5",
    "cliente": "Pedro Sánchez",
    "activo": "Tesla Inc. (TSLA)",
    "monto": 45000,
    "tipo": "acciones",
    "fecha": "2024-10-14",
    "rentabilidad": 18.5
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Investment not found"
}
```

**Response (403 Forbidden - analyst role):**
```json
{
  "success": false,
  "message": "Access denied. Required role: admin"
}
```

---

## 🧪 Pruebas con cURL

### 1. Login como Admin
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"1234"}'
```

**Guarda el token de la respuesta para los siguientes comandos.**

### 2. Listar Inversiones
```bash
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 3. Crear Inversión (Admin)
```bash
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "Laura Fernández",
    "activo": "Microsoft Corp. (MSFT)",
    "monto": 60000,
    "tipo": "acciones",
    "rentabilidad": 15.2
  }'
```

### 4. Eliminar Inversión (Admin)
```bash
curl -X DELETE http://localhost:3000/api/inversiones/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Intentar Crear como Analyst (debe fallar)
```bash
# Primero login como analyst
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"analyst","password":"1234"}'

# Luego intentar crear (debe retornar 403)
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer ANALYST_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "Test",
    "activo": "Test",
    "monto": 1000,
    "tipo": "acciones",
    "rentabilidad": 5
  }'
```

---

## 🧪 Pruebas con Postman

Importa la colección incluida en `postman_collection.json` para probar todos los endpoints.

### Pasos:
1. Abrir Postman
2. Click en "Import" → "Upload Files"
3. Seleccionar `postman_collection.json`
4. La colección incluye:
   - Variables de entorno pre-configuradas
   - Todos los endpoints documentados
   - Ejemplos de requests válidos e inválidos
   - Scripts para guardar automáticamente el token

### Uso de la colección:
1. Ejecutar "Login Admin" o "Login Analyst"
2. El token se guarda automáticamente en las variables
3. Los demás requests usarán el token automáticamente

---

## 📁 Estructura del Proyecto

```
minicartera/
├── lib/
│   ├── auth.ts                    # Servicio de autenticación y JWT
│   ├── middleware.ts              # Middlewares de auth y roles
│   ├── models/
│   │   └── investment.ts          # Modelo de inversión
│   ├── services/
│   │   └── investmentService.ts   # Lógica de negocio
│   └── validators/
│       └── investmentValidator.ts # Validación con Zod
├── pages/
│   └── api/
│       ├── login.ts               # Endpoint de login
│       └── inversiones/
│           ├── index.ts           # GET/POST inversiones
│           └── [id].ts            # DELETE inversión
├── API_README.md                  # Esta documentación
└── postman_collection.json        # Colección de Postman
```

---

## 🔐 Seguridad

- **JWT Secret:** En producción, usar variable de entorno `JWT_SECRET`
- **Tokens:** Expiran en 24 horas
- **Contraseñas:** En producción, usar bcrypt para hash
- **HTTPS:** Usar HTTPS en producción
- **Rate Limiting:** Considerar agregar rate limiting

---

## 🛠️ Tecnologías Utilizadas

- **Next.js 15** - Framework React con API Routes
- **TypeScript** - Tipado estático
- **jsonwebtoken** - Generación y validación de JWT
- **Zod** - Validación de esquemas
- **Node.js** - Runtime

---

## 📝 Modelo de Datos

### Investment
```typescript
{
  id: string;              // ID único
  cliente: string;         // Nombre del cliente
  activo: string;          // Nombre del activo
  monto: number;           // Monto invertido
  tipo: InvestmentType;    // Tipo de inversión
  fecha: string;           // Fecha (YYYY-MM-DD)
  rentabilidad: number;    // Rentabilidad en %
}
```

### InvestmentType
```typescript
'acciones' | 'bonos' | 'fondos' | 'criptomonedas' | 'inmobiliario'
```

---

## ⚠️ Validaciones

### Crear Inversión
- `cliente`: Requerido, 1-100 caracteres
- `activo`: Requerido, 1-100 caracteres
- `monto`: Requerido, debe ser positivo
- `tipo`: Requerido, debe ser un tipo válido
- `rentabilidad`: Requerido, entre -100% y 1000%

---

## 🐛 Solución de Problemas

### Error: "Cannot find module '@/lib/auth'"
Asegúrate de que el `tsconfig.json` tenga configurado el path alias:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Error: "Module not found: jsonwebtoken"
Instala las dependencias:
```bash
pnpm add jsonwebtoken bcryptjs
pnpm add -D @types/jsonwebtoken @types/bcryptjs
```

### Token inválido o expirado
Genera un nuevo token haciendo login nuevamente.

---

## 📄 Licencia

MIT

---

## 👨‍💻 Autor

Desarrollado como ejercicio de evaluación técnica para el sector financiero.
