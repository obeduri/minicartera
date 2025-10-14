# ✅ Checklist de Verificación - API de Inversiones

Use esta lista para verificar que todo funciona correctamente.

## 📦 Instalación

- [ ] Ejecutar `pnpm install`
- [ ] Ejecutar `pnpm add jsonwebtoken bcryptjs`
- [ ] Ejecutar `pnpm add -D @types/jsonwebtoken @types/bcryptjs`
- [ ] O simplemente ejecutar `./setup.sh` (Linux/Mac) o `setup.bat` (Windows)

## 🚀 Servidor

- [ ] Ejecutar `pnpm dev`
- [ ] Verificar que el servidor inicia sin errores
- [ ] Verificar que está disponible en `http://localhost:3000`

## 🔐 Autenticación

### Login Admin
- [ ] Hacer POST a `/api/login` con `{"username":"admin","password":"1234"}`
- [ ] Verificar status 200
- [ ] Verificar que retorna `token`
- [ ] Verificar que `user.role` es "admin"
- [ ] Copiar el token para las siguientes pruebas

### Login Analyst
- [ ] Hacer POST a `/api/login` con `{"username":"analyst","password":"1234"}`
- [ ] Verificar status 200
- [ ] Verificar que retorna `token`
- [ ] Verificar que `user.role` es "analyst"

### Login Inválido
- [ ] Hacer POST a `/api/login` con credenciales incorrectas
- [ ] Verificar status 401
- [ ] Verificar mensaje "Invalid credentials"

## 📊 Inversiones - Admin

### GET Inversiones
- [ ] Hacer GET a `/api/inversiones` con token de admin
- [ ] Verificar status 200
- [ ] Verificar que retorna array con 4 inversiones
- [ ] Verificar que retorna objeto `stats`
- [ ] Verificar que `stats.total` es 4
- [ ] Verificar que `stats.totalMonto` es 255000

### POST Inversión
- [ ] Hacer POST a `/api/inversiones` con token de admin
- [ ] Usar datos válidos:
  ```json
  {
    "cliente": "Test Cliente",
    "activo": "Test Activo",
    "monto": 10000,
    "tipo": "acciones",
    "rentabilidad": 10
  }
  ```
- [ ] Verificar status 201
- [ ] Verificar que retorna la inversión creada
- [ ] Verificar que tiene `id` asignado
- [ ] Verificar que tiene `fecha` asignada

### GET Inversiones (después de crear)
- [ ] Hacer GET a `/api/inversiones` con token de admin
- [ ] Verificar que ahora hay 5 inversiones
- [ ] Verificar que `stats.total` es 5

### DELETE Inversión
- [ ] Hacer DELETE a `/api/inversiones/5` con token de admin
- [ ] Verificar status 200
- [ ] Verificar mensaje de confirmación
- [ ] Verificar que retorna los datos eliminados

### GET Inversiones (después de eliminar)
- [ ] Hacer GET a `/api/inversiones` con token de admin
- [ ] Verificar que vuelve a haber 4 inversiones
- [ ] Verificar que `stats.total` es 4

## 📊 Inversiones - Analyst

### GET Inversiones (debe funcionar)
- [ ] Hacer GET a `/api/inversiones` con token de analyst
- [ ] Verificar status 200
- [ ] Verificar que retorna las inversiones

### POST Inversión (debe fallar)
- [ ] Hacer POST a `/api/inversiones` con token de analyst
- [ ] Verificar status 403
- [ ] Verificar mensaje "Access denied. Required role: admin"

### DELETE Inversión (debe fallar)
- [ ] Hacer DELETE a `/api/inversiones/1` con token de analyst
- [ ] Verificar status 403
- [ ] Verificar mensaje "Access denied. Required role: admin"

## ❌ Casos de Error

### Sin Token
- [ ] Hacer GET a `/api/inversiones` sin header Authorization
- [ ] Verificar status 401
- [ ] Verificar mensaje sobre token no proporcionado

### Token Inválido
- [ ] Hacer GET a `/api/inversiones` con token inválido
- [ ] Verificar status 401
- [ ] Verificar mensaje "Invalid or expired token"

### Datos Inválidos al Crear
- [ ] Hacer POST a `/api/inversiones` con `monto: -1000`
- [ ] Verificar status 400
- [ ] Verificar mensaje de validación

- [ ] Hacer POST con `tipo: "invalid"`
- [ ] Verificar status 400
- [ ] Verificar mensaje de validación

- [ ] Hacer POST con `cliente: ""`
- [ ] Verificar status 400
- [ ] Verificar mensaje de validación

### ID Inexistente
- [ ] Hacer DELETE a `/api/inversiones/999`
- [ ] Verificar status 404
- [ ] Verificar mensaje "Investment not found"

## 📚 Documentación

- [ ] Verificar que existe `README.md`
- [ ] Verificar que existe `API_README.md`
- [ ] Verificar que existe `TESTING_GUIDE.md`
- [ ] Verificar que existe `IMPLEMENTATION_SUMMARY.md`
- [ ] Verificar que existe `QUICK_REFERENCE.md`
- [ ] Verificar que existe `postman_collection.json`

## 🔧 Postman

- [ ] Importar `postman_collection.json` en Postman
- [ ] Verificar que se importó correctamente
- [ ] Ejecutar "Login Admin"
- [ ] Verificar que el token se guardó automáticamente
- [ ] Ejecutar "Get All Inversiones"
- [ ] Verificar que funciona con el token guardado
- [ ] Ejecutar todos los requests de la colección
- [ ] Verificar que los casos exitosos funcionan
- [ ] Verificar que los casos de error retornan los códigos esperados

## 📁 Estructura de Archivos

- [ ] Verificar que existe `lib/auth.ts`
- [ ] Verificar que existe `lib/middleware.ts`
- [ ] Verificar que existe `lib/models/investment.ts`
- [ ] Verificar que existe `lib/services/investmentService.ts`
- [ ] Verificar que existe `lib/validators/investmentValidator.ts`
- [ ] Verificar que existe `pages/api/login.ts`
- [ ] Verificar que existe `pages/api/inversiones/index.ts`
- [ ] Verificar que existe `pages/api/inversiones/[id].ts`

## 🎯 Funcionalidades Completas

- [ ] Autenticación con JWT funciona
- [ ] Tokens se generan correctamente
- [ ] Tokens se validan correctamente
- [ ] Control de roles funciona (admin vs analyst)
- [ ] GET inversiones funciona para ambos roles
- [ ] POST inversiones funciona solo para admin
- [ ] DELETE inversiones funciona solo para admin
- [ ] Validación de datos funciona
- [ ] Errores retornan códigos HTTP apropiados
- [ ] Estadísticas se calculan correctamente
- [ ] IDs se generan automáticamente
- [ ] Fechas se asignan automáticamente

## 🏆 Resultado Final

Si todos los items están marcados, ¡la API está funcionando perfectamente! 🎉

### Resumen de Pruebas

- **Total de pruebas:** ~50
- **Autenticación:** ✅
- **Autorización:** ✅
- **CRUD Inversiones:** ✅
- **Validación:** ✅
- **Manejo de Errores:** ✅
- **Documentación:** ✅

---

## 📝 Notas

- Los datos se almacenan en memoria (se pierden al reiniciar)
- Los tokens expiran en 24 horas
- Hay 4 inversiones pre-cargadas
- 2 usuarios disponibles: admin y analyst

---

## 🚀 Próximos Pasos (Opcional)

Si quieres extender la API:

- [ ] Agregar base de datos real (PostgreSQL, MongoDB)
- [ ] Agregar hash de contraseñas con bcrypt
- [ ] Agregar refresh tokens
- [ ] Agregar paginación en GET
- [ ] Agregar filtros y búsqueda
- [ ] Agregar PUT para actualizar inversiones
- [ ] Agregar tests unitarios (Jest)
- [ ] Agregar tests de integración
- [ ] Agregar rate limiting
- [ ] Agregar logging
- [ ] Agregar métricas y monitoreo
- [ ] Dockerizar la aplicación

---

**¡Éxito con las pruebas!** 🎯
