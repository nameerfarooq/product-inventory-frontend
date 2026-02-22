# Product Inventory Frontend

Vite + React + TypeScript frontend for Product Inventory.

Run locally:

```bash
npm install
npm run dev
```

Set backend API base URL with an env var in a `.env` file at project root:

```
VITE_API_BASE=http://localhost:3000
```

The app expects the following endpoints (as provided):

- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`
- `PATCH /products/:id/restore`
