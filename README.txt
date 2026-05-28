Entrega Nº1 – Backend II
Autenticación con Passport Local + JWT
Alumno: Joaquín Santos

Descripción
Proyecto backend que implementa un sistema de autenticación utilizando:

Node.js + Express
PostgreSQL + Sequelize
Passport Local
Passport JWT
JSON Web Tokens (JWT)

Incluye registro, login, generación de token, validación de token y ruta protegida /current.
Cumple con todos los criterios de la entrega.

Estructura del proyecto
Código
/config
   passport.config.js
/database
   db.js
/models
   User.js
/routes
   users.router.js
   sessions.router.js
/utils
   hash.js
server.js

Modelo User
id
first_name
last_name
email (único)
age
password (hasheado)
role (por defecto: user)

Autenticación
Registro de usuario
POST /api/users/register
Body:
json
{
  "first_name": "Joaquín",
  "last_name": "Santos",
  "email": "joaquin@test.com",
  "age": 25,
  "password": "1234"
}
Respuesta:
json
{
  "message": "Usuario registrado correctamente",
  "user": {
    "id": 1,
    "email": "joaquin@test.com"
  }
}
✔ Login con Passport Local
POST /api/sessions/login

Body:
json
{
  "email": "joaquin@test.com",
  "password": "1234"
}
Respuesta:
json
{
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
✔ Ruta protegida con JWT
GET /api/sessions/current

Headers:
Código
Authorization: Bearer <token>
Respuesta:
json
{
  "message": "Usuario autenticado",
  "user": {
    "id": 1,
    "email": "joaquin@test.com",
    "role": "user"
  }
}
🔧 Passport
Estrategias implementadas:
LocalStrategy
Valida email y contraseña

Devuelve el usuario si es correcto

JWTStrategy
Extrae token desde Authorization: Bearer <token>

Valida el usuario por ID

Protege rutas privadas

🗄 Base de datos
PostgreSQL

Sequelize ORM

Sincronización automática con sequelize.sync({ alter: true })

Pruebas con Postman
Registrar usuario → POST /api/users/register

Loguearse → POST /api/sessions/login

Copiar token

Acceder a /current → GET /api/sessions/current

Agregar header:

Código
Authorization: Bearer <token>