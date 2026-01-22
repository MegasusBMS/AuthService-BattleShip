## AuthService

Serviciu simplu de autentificare (Node.js + Express) cu utilizatori in memorie si JWT.

### Endpoints
- POST `/auth/signup` body: `{ "email": string, "username": string, "password": string }`
  - Creeaza user si returneaza `{ token, user }`

- POST `/auth/login` body: `{ "username": string, "password": string }`
  - Autentifica si returneaza `{ token, user }`

- POST `/auth/introspect` body: `{ "token": string }`
  - Verifica validitatea JWT si returneaza `{ active: boolean, payload? }`

### Rulare
1. Instalare dependinte:
   - `npm install`

2. Variabile de mediu (optional):
   - `PORT` (default 3001)
   - `JWT_SECRET` (default dev secret)
   - `JWT_TTL` (default 1h)

3. Start:
   - `npm run start` sau `npm run dev`


