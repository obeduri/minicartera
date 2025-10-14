# 💼 MiniCartera - API de Gestión de Inversiones

API RESTful para gestión de inversiones con autenticación JWT y control de acceso basado en roles, diseñada para asesores financieros.

## 🚀 Características

- ✅ **Autenticación JWT** - Login seguro con tokens
- ✅ **Control de Roles** - Admin (acceso completo) y Analyst (solo lectura)
- ✅ **CRUD de Inversiones** - Crear, leer y eliminar inversiones
- ✅ **Validación de Datos** - Validación robusta con Zod
- ✅ **Estadísticas** - Cálculo automático de métricas
- ✅ **TypeScript** - Tipado estático completo
- ✅ **Next.js 15** - Framework moderno con API Routes

## 📋 Requisitos

- Node.js 20+
- pnpm

## ⚡ Inicio Rápido

### 1. Instalar Dependencias

```bash
pnpm install
pnpm add jsonwebtoken bcryptjs
pnpm add -D @types/jsonwebtoken @types/bcryptjs
```

### 2. Iniciar el Servidor

```bash
pnpm dev
```

El servidor estará disponible en `http://localhost:3000`

### 3. Probar la API

```bash
# Login
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"1234"}'

# Ver inversiones (usa el token del login)
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

## 👥 Usuarios Disponibles

| Usuario | Contraseña | Rol | Permisos |
|---------|------------|-----|----------|
| `admin` | `1234` | Admin | Ver, crear y eliminar inversiones |
| `analyst` | `1234` | Analyst | Solo ver inversiones |

## 📡 Endpoints

### Autenticación
- `POST /api/login` - Autenticar y obtener JWT

### Inversiones
- `GET /api/inversiones` - Listar inversiones (requiere auth)
- `POST /api/inversiones` - Crear inversión (solo admin)
- `DELETE /api/inversiones/:id` - Eliminar inversión (solo admin)

## 📚 Documentación Completa

- **[API_README.md](./API_README.md)** - Documentación completa de la API
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Guía detallada de pruebas
- **[postman_collection.json](./postman_collection.json)** - Colección de Postman

## 🏗️ Estructura del Proyecto

```
minicartera/
├── lib/
│   ├── auth.ts                    # Autenticación y JWT
│   ├── middleware.ts              # Middlewares de auth/roles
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
├── API_README.md                  # Documentación API
├── TESTING_GUIDE.md               # Guía de pruebas
└── postman_collection.json        # Colección Postman
```

## 🧪 Pruebas

### Con cURL

Ver [TESTING_GUIDE.md](./TESTING_GUIDE.md) para ejemplos detallados.

### Con Postman

1. Importar `postman_collection.json`
2. Ejecutar "Login Admin" o "Login Analyst"
3. El token se guarda automáticamente
4. Probar los demás endpoints

## 🛠️ Tecnologías

- **Next.js 15** - Framework React
- **TypeScript** - Tipado estático
- **jsonwebtoken** - JWT
- **Zod** - Validación de esquemas
- **Chakra UI v3** - Componentes UI
- **Tailwind CSS v4** - Estilos

## 📝 Modelo de Datos

```typescript
{
  id: string;              // ID único
  cliente: string;         // Nombre del cliente
  activo: string;          // Nombre del activo
  monto: number;           // Monto invertido
  tipo: 'acciones' | 'bonos' | 'fondos' | 'criptomonedas' | 'inmobiliario';
  fecha: string;           // Fecha (YYYY-MM-DD)
  rentabilidad: number;    // Rentabilidad en %
}
```

## 🔐 Seguridad

- Tokens JWT con expiración de 24 horas
- Control de acceso basado en roles
- Validación de entrada con Zod
- Middleware de autenticación y autorización

## 📖 Recursos Adicionales

- [Next.js Documentation](https://nextjs.org/docs)
- [Zod Documentation](https://zod.dev)
- [JWT.io](https://jwt.io)

## 📄 Licencia

MIT

---

**Desarrollado como ejercicio técnico para el sector financiero** 💼
