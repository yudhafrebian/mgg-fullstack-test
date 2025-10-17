## Products CRUD (React + Spring Boot + PostgreSQL)

### Prerequisites
- Java 17+
- Maven 3.9+
- Node 18+
- Docker (optional for PostgreSQL)

### 1) Start PostgreSQL
Using Docker:

```bash
docker compose up -d db
```

Default credentials are configured in `backend/src/main/resources/application.yml`.

### 2) Run Backend

```bash
cd backend
mvn spring-boot:run
```

On first start, `schema.sql` creates the `products` table. A bootstrap runner imports up to 50 products from `https://famme.no/products.json` if the table is empty.

REST API endpoints:
- GET `/api/products` (supports `page`, `size`, `q`)
- GET `/api/products/{id}`
- POST `/api/products`
- PUT `/api/products/{id}`
- DELETE `/api/products/{id}`

### 3) Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite dev server runs at `http://localhost:5173`. It proxies `/api` to `http://localhost:8080`.

### Notes
- Styling uses TailwindCSS
- Frontend uses Axios, React 18, TypeScript
- Backend uses Spring Boot 3, JPA, PostgreSQL driver


