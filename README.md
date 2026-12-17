# Tokri

A small e-commerce website for student essentials.

**Stack:** React 18 (Vite), Spring Boot 3.5 (Java 17, Maven), REST APIs, PostgreSQL, JWT authentication.

## Features
- Sign up, log in, and view/update account details (BCrypt passwords, JWT)
- Browse products, search, filter by category
- Product details page
- Basket that survives a page refresh
- Checkout with cash on delivery, with server-side price and stock checks
- Order history for each user

## You need
- JDK 17
- Maven 3.6.3+ (IntelliJ IDEA has it built in)
- PostgreSQL
- Node.js 18 or 20+

## How to run

**1. Create the database** (in pgAdmin's Query Tool, or psql):
```sql
CREATE DATABASE tokri;
```

**2. Set your PostgreSQL password** in `backend/src/main/resources/application.properties`.
The default username and password are both `postgres`:
```
spring.datasource.password=${DB_PASSWORD:postgres}
                                         ^ replace with your password
```

**3. Start the backend**
```bash
cd backend
mvn spring-boot:run
```
In IntelliJ: open the `backend` folder, wait for Maven to load, and run `TokriApplication`.
Tables and 12 sample products are created automatically. It runs on http://localhost:8081

**4. Start the frontend** (in a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173**

## REST API

| Method | Endpoint | Login needed | What it does |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create an account, returns a JWT |
| POST | `/api/auth/login` | No | Log in, returns a JWT |
| GET | `/api/products` | No | List all products |
| GET | `/api/products/{id}` | No | Get one product |
| POST | `/api/orders` | Yes | Place an order |
| GET | `/api/orders` | Yes | List my orders |
| GET | `/api/account` | Yes | View account details and order summary |
| PUT | `/api/account` | Yes | Update display name |

Protected endpoints expect the header `Authorization: Bearer <token>`.

## Project structure
```
backend/src/main/java/com/tokri
  controller/   REST endpoints
  service/      business logic
  repository/   database access (Spring Data JPA)
  entity/       database tables as Java classes
  dto/          request and response shapes
  security/     JWT creation and checking
  config/       security rules, sample data
  exception/    error handling

frontend/src
  pages/        Shop, ProductPage, Cart, Auth, Orders, Account
  components/   Loader
  store.jsx     logged-in user + basket (React Context)
  api.js        helper for calling the backend
```

## Deploying (Netlify + Render/Railway + PostgreSQL)
Netlify hosts the React frontend (`netlify.toml` and `frontend/public/_redirects` are included). Spring Boot + PostgreSQL run on a Java/Docker host:
1. **Database:** Create a PostgreSQL database (e.g., Neon or Render PostgreSQL).
2. **Backend:** Deploy `backend/` using `backend/Dockerfile` with `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, and `CORS_ALLOWED_ORIGINS` (your Netlify URL).
3. **Frontend (Netlify):** Connect this repo to Netlify (auto-configured via `netlify.toml`), set `VITE_API_URL` to your backend URL, and deploy.

## Common problems
- `password authentication failed`: fix the password in step 2.
- `database "tokri" does not exist`: do step 1.
- `Port 8081 was already in use`: stop the other app using that port.
- Website says it can't load / something went wrong: the backend isn't running (step 3).

## Scope
This is a learning project. It has no online payments or admin panel, and the JWT is kept in
localStorage for simplicity (a production app would prefer an httpOnly cookie).
