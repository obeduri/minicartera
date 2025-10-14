# 🚀 Quick Reference - API de Inversiones

## 📡 Endpoints

### Authentication
```
POST /api/login
Body: { "username": "admin", "password": "1234" }
Response: { "success": true, "token": "...", "user": {...} }
```

### Inversiones

#### Get All
```
GET /api/inversiones
Headers: Authorization: Bearer <token>
Response: { "success": true, "data": [...], "stats": {...} }
```

#### Create
```
POST /api/inversiones
Headers: Authorization: Bearer <token>
Body: {
  "cliente": "string",
  "activo": "string",
  "monto": number,
  "tipo": "acciones|bonos|fondos|criptomonedas|inmobiliario",
  "rentabilidad": number
}
Response: { "success": true, "data": [...] }
```

#### Delete
```
DELETE /api/inversiones/:id
Headers: Authorization: Bearer <token>
Response: { "success": true, "message": "...", "data": {...} }
```

---

## 👥 Users

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| admin | 1234 | admin | GET, POST, DELETE |
| analyst | 1234 | analyst | GET only |

---

## 🔑 HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (no/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `405` - Method Not Allowed

---

## 📋 Investment Types

- `acciones` - Stocks
- `bonos` - Bonds
- `fondos` - Funds
- `criptomonedas` - Cryptocurrencies
- `inmobiliario` - Real Estate

---

## 🧪 Quick Test

```bash
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"1234"}' | jq -r '.token')

# 2. Get all
curl -X GET http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer $TOKEN"

# 3. Create
curl -X POST http://localhost:3000/api/inversiones \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "Test",
    "activo": "Test Asset",
    "monto": 10000,
    "tipo": "acciones",
    "rentabilidad": 10
  }'

# 4. Delete
curl -X DELETE http://localhost:3000/api/inversiones/5 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📁 Project Structure

```
lib/
├── auth.ts                    # JWT & authentication
├── middleware.ts              # Auth & role middlewares
├── models/investment.ts       # Data model
├── services/investmentService.ts  # Business logic
└── validators/investmentValidator.ts  # Zod validation

pages/api/
├── login.ts                   # Login endpoint
└── inversiones/
    ├── index.ts               # GET/POST
    └── [id].ts                # DELETE
```

---

## 🛠️ Commands

```bash
# Install
pnpm install
pnpm add jsonwebtoken bcryptjs
pnpm add -D @types/jsonwebtoken @types/bcryptjs

# Run
pnpm dev          # Development
pnpm build        # Build
pnpm start        # Production
pnpm lint         # Lint

# Or use setup script
./setup.sh        # Linux/Mac
setup.bat         # Windows
```

---

## 📚 Documentation Files

- `README.md` - Main documentation
- `API_README.md` - Complete API docs
- `TESTING_GUIDE.md` - Testing guide
- `IMPLEMENTATION_SUMMARY.md` - Implementation details
- `postman_collection.json` - Postman collection
- `QUICK_REFERENCE.md` - This file

---

## 🔐 Security Notes

- JWT tokens expire in 24 hours
- Change `JWT_SECRET` in production
- Use HTTPS in production
- Passwords are hardcoded (for demo only)

---

## ⚡ Common Issues

**Module not found '@/lib/auth'**
→ Check `tsconfig.json` paths configuration

**Module not found: jsonwebtoken**
→ Run `pnpm add jsonwebtoken bcryptjs`

**401 Unauthorized**
→ Check token in Authorization header: `Bearer <token>`

**403 Forbidden**
→ Check user role (analyst can't POST/DELETE)

---

## 📊 Sample Data

4 investments pre-loaded:
1. Apple Stock - $50,000 - 12.5%
2. US Treasury Bonds - $100,000 - 4.2%
3. Vanguard ETF - $75,000 - 8.7%
4. Bitcoin - $30,000 - 25.3%

Total: $255,000 | Avg Return: 12.67%
