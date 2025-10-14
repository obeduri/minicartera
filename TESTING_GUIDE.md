# 🧪 Guía Completa de Pruebas - API de Inversiones

Esta guía te ayudará a probar todos los endpoints de la API de manera sistemática.

## 📋 Índice
1. [Configuración Inicial](#configuración-inicial)
2. [Pruebas con cURL](#pruebas-con-curl)
3. [Pruebas con Postman](#pruebas-con-postman)
4. [Casos de Prueba](#casos-de-prueba)
5. [Verificación de Roles](#verificación-de-roles)

---

## Configuración Inicial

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

Verifica que el servidor esté corriendo en `http://localhost:3000`

---

## Pruebas con cURL

### Escenario 1: Flujo Completo como Admin

#### Paso 1: Login como Admin
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"1234"}'
```

**Resultado esperado:**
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

**⚠️ IMPORTANTE:** Copia el valor del campo `token` para usarlo en los siguientes comandos.

#### Paso 2: Ver Todas las Inversiones
```bash
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- Status: 200 OK
- Array con 4 inversiones iniciales
- Objeto `stats` con estadísticas

#### Paso 3: Crear Nueva Inversión
```bash
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "Laura Fernández",
    "activo": "Microsoft Corp. (MSFT)",
    "monto": 60000,
    "tipo": "acciones",
    "rentabilidad": 15.2
  }'
```

**Resultado esperado:**
- Status: 201 Created
- Objeto con la nueva inversión creada (id: "5")

#### Paso 4: Verificar que se Creó
```bash
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- Ahora debe haber 5 inversiones
- `stats.total` debe ser 5

#### Paso 5: Eliminar Inversión
```bash
curl -X DELETE http://localhost:3000/api/inversiones/5 \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- Status: 200 OK
- Mensaje de confirmación con los datos eliminados

---

### Escenario 2: Flujo como Analyst (Solo Lectura)

#### Paso 1: Login como Analyst
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"analyst","password":"1234"}'
```

**Resultado esperado:**
- Token con role: "analyst"

#### Paso 2: Ver Inversiones (Debe Funcionar)
```bash
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer TOKEN_ANALYST"
```

**Resultado esperado:**
- Status: 200 OK
- Lista de inversiones visible

#### Paso 3: Intentar Crear (Debe Fallar)
```bash
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer TOKEN_ANALYST" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "Test",
    "activo": "Test",
    "monto": 1000,
    "tipo": "acciones",
    "rentabilidad": 5
  }'
```

**Resultado esperado:**
- Status: 403 Forbidden
- Mensaje: "Access denied. Required role: admin"

#### Paso 4: Intentar Eliminar (Debe Fallar)
```bash
curl -X DELETE http://localhost:3000/api/inversiones/1 \
  -H "Authorization: Bearer TOKEN_ANALYST"
```

**Resultado esperado:**
- Status: 403 Forbidden
- Mensaje: "Access denied. Required role: admin"

---

### Escenario 3: Validación de Errores

#### Error 1: Login con Credenciales Inválidas
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"wrong","password":"wrong"}'
```

**Resultado esperado:**
- Status: 401 Unauthorized
- Mensaje: "Invalid credentials"

#### Error 2: Request sin Token
```bash
curl -X GET http://localhost:3000/api/inversiones
```

**Resultado esperado:**
- Status: 401 Unauthorized
- Mensaje: "No token provided..."

#### Error 3: Token Inválido
```bash
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer token_invalido"
```

**Resultado esperado:**
- Status: 401 Unauthorized
- Mensaje: "Invalid or expired token"

#### Error 4: Datos Inválidos al Crear
```bash
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer TU_TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "",
    "activo": "Test",
    "monto": -1000,
    "tipo": "invalid",
    "rentabilidad": 5
  }'
```

**Resultado esperado:**
- Status: 400 Bad Request
- Mensaje con errores de validación

#### Error 5: Eliminar Inversión Inexistente
```bash
curl -X DELETE http://localhost:3000/api/inversiones/999 \
  -H "Authorization: Bearer TU_TOKEN_ADMIN"
```

**Resultado esperado:**
- Status: 404 Not Found
- Mensaje: "Investment not found"

---

## Pruebas con Postman

### Importar la Colección

1. Abrir Postman
2. Click en **Import**
3. Seleccionar el archivo `postman_collection.json`
4. La colección se importará con todas las pruebas

### Estructura de la Colección

```
Mini API Inversiones/
├── Authentication/
│   ├── Login Admin
│   ├── Login Analyst
│   └── Login Invalid Credentials
├── Inversiones/
│   ├── Get All Inversiones
│   ├── Get Inversiones Without Token
│   ├── Create Inversion (Admin)
│   ├── Create Inversion - Bonos
│   ├── Create Inversion - Criptomonedas
│   ├── Create Inversion - Invalid Data
│   ├── Delete Inversion (Admin)
│   └── Delete Non-Existent Inversion
└── Role Testing/
    ├── Analyst - Get Inversiones (Should Work)
    ├── Analyst - Create Inversion (Should Fail)
    └── Analyst - Delete Inversion (Should Fail)
```

### Flujo de Prueba Recomendado

1. **Ejecutar "Login Admin"**
   - El token se guarda automáticamente
   - Verifica que el status sea 200

2. **Ejecutar "Get All Inversiones"**
   - Verifica que retorne 4 inversiones iniciales
   - Revisa las estadísticas

3. **Ejecutar "Create Inversion (Admin)"**
   - Verifica status 201
   - Nota el ID generado

4. **Ejecutar "Get All Inversiones" nuevamente**
   - Verifica que ahora haya 5 inversiones

5. **Ejecutar "Delete Inversion (Admin)"**
   - Cambia el ID en la URL al recién creado
   - Verifica status 200

6. **Ejecutar "Login Analyst"**
   - El token de analyst reemplaza al de admin

7. **Ejecutar "Analyst - Get Inversiones (Should Work)"**
   - Debe funcionar (status 200)

8. **Ejecutar "Analyst - Create Inversion (Should Fail)"**
   - Debe fallar con 403

9. **Ejecutar "Analyst - Delete Inversion (Should Fail)"**
   - Debe fallar con 403

---

## Casos de Prueba

### ✅ Casos Exitosos

| # | Descripción | Endpoint | Método | Role | Status Esperado |
|---|-------------|----------|--------|------|-----------------|
| 1 | Login admin | `/api/login` | POST | - | 200 |
| 2 | Login analyst | `/api/login` | POST | - | 200 |
| 3 | Ver inversiones (admin) | `/api/inversiones` | GET | admin | 200 |
| 4 | Ver inversiones (analyst) | `/api/inversiones` | GET | analyst | 200 |
| 5 | Crear inversión (admin) | `/api/inversiones` | POST | admin | 201 |
| 6 | Eliminar inversión (admin) | `/api/inversiones/:id` | DELETE | admin | 200 |

### ❌ Casos de Error

| # | Descripción | Endpoint | Método | Status Esperado | Error |
|---|-------------|----------|--------|-----------------|-------|
| 1 | Login inválido | `/api/login` | POST | 401 | Invalid credentials |
| 2 | Sin token | `/api/inversiones` | GET | 401 | No token provided |
| 3 | Token inválido | `/api/inversiones` | GET | 401 | Invalid token |
| 4 | Analyst crear | `/api/inversiones` | POST | 403 | Access denied |
| 5 | Analyst eliminar | `/api/inversiones/:id` | DELETE | 403 | Access denied |
| 6 | Datos inválidos | `/api/inversiones` | POST | 400 | Validation error |
| 7 | ID inexistente | `/api/inversiones/:id` | DELETE | 404 | Not found |

---

## Verificación de Roles

### Matriz de Permisos

| Endpoint | Método | Admin | Analyst | Sin Auth |
|----------|--------|-------|---------|----------|
| `/api/login` | POST | ✅ | ✅ | ✅ |
| `/api/inversiones` | GET | ✅ | ✅ | ❌ |
| `/api/inversiones` | POST | ✅ | ❌ | ❌ |
| `/api/inversiones/:id` | DELETE | ✅ | ❌ | ❌ |

### Verificar Permisos

**Como Admin:**
```bash
# Login
TOKEN_ADMIN=$(curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"1234"}' | jq -r '.token')

# Probar GET (debe funcionar)
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer $TOKEN_ADMIN"

# Probar POST (debe funcionar)
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"cliente":"Test","activo":"Test","monto":1000,"tipo":"acciones","rentabilidad":5}'

# Probar DELETE (debe funcionar)
curl -X DELETE http://localhost:3000/api/inversiones/5 \
  -H "Authorization: Bearer $TOKEN_ADMIN"
```

**Como Analyst:**
```bash
# Login
TOKEN_ANALYST=$(curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"analyst","password":"1234"}' | jq -r '.token')

# Probar GET (debe funcionar)
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer $TOKEN_ANALYST"

# Probar POST (debe fallar con 403)
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer $TOKEN_ANALYST" \
  -H "Content-Type: application/json" \
  -d '{"cliente":"Test","activo":"Test","monto":1000,"tipo":"acciones","rentabilidad":5}'

# Probar DELETE (debe fallar con 403)
curl -X DELETE http://localhost:3000/api/inversiones/1 \
  -H "Authorization: Bearer $TOKEN_ANALYST"
```

---

## 📊 Checklist de Pruebas

### Autenticación
- [ ] Login exitoso con admin
- [ ] Login exitoso con analyst
- [ ] Login fallido con credenciales inválidas
- [ ] Token se genera correctamente
- [ ] Token incluye información del usuario

### Autorización
- [ ] Requests sin token son rechazados (401)
- [ ] Tokens inválidos son rechazados (401)
- [ ] Admin puede ver inversiones
- [ ] Analyst puede ver inversiones
- [ ] Admin puede crear inversiones
- [ ] Analyst NO puede crear inversiones (403)
- [ ] Admin puede eliminar inversiones
- [ ] Analyst NO puede eliminar inversiones (403)

### Validación
- [ ] Cliente vacío es rechazado
- [ ] Activo vacío es rechazado
- [ ] Monto negativo es rechazado
- [ ] Tipo inválido es rechazado
- [ ] Rentabilidad fuera de rango es rechazada
- [ ] Datos válidos son aceptados

### Funcionalidad
- [ ] GET retorna todas las inversiones
- [ ] GET retorna estadísticas correctas
- [ ] POST crea inversión con ID único
- [ ] POST asigna fecha automáticamente
- [ ] DELETE elimina inversión existente
- [ ] DELETE retorna 404 para ID inexistente
- [ ] Estadísticas se actualizan correctamente

---

## 🐛 Troubleshooting

### Problema: "Cannot find module '@/lib/auth'"
**Solución:** Verifica que `tsconfig.json` tenga:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Problema: "Module not found: jsonwebtoken"
**Solución:**
```bash
pnpm add jsonwebtoken bcryptjs
pnpm add -D @types/jsonwebtoken @types/bcryptjs
```

### Problema: Token expirado
**Solución:** Los tokens expiran en 24 horas. Genera uno nuevo haciendo login.

### Problema: ECONNREFUSED
**Solución:** Asegúrate de que el servidor esté corriendo con `pnpm dev`

---

## 📝 Notas Adicionales

- Los datos se almacenan en memoria, se reinician al reiniciar el servidor
- Los tokens son válidos por 24 horas
- El JWT secret por defecto es para desarrollo, cámbialo en producción
- Todas las fechas se generan automáticamente en formato YYYY-MM-DD

---

## ✅ Resumen de Resultados Esperados

Al completar todas las pruebas, deberías haber verificado:

1. ✅ Autenticación funciona correctamente
2. ✅ Tokens JWT se generan y validan
3. ✅ Control de acceso basado en roles funciona
4. ✅ Admin tiene acceso completo
5. ✅ Analyst solo tiene acceso de lectura
6. ✅ Validación de datos funciona
7. ✅ Errores retornan códigos HTTP apropiados
8. ✅ CRUD completo de inversiones funciona
9. ✅ Estadísticas se calculan correctamente
10. ✅ Middleware de autenticación y autorización funciona

---

**¡Pruebas completadas! 🎉**
