# Pedidos360 — Frontend

Interfaz de usuario de Pedidos360: React 19 + Vite, con login mediante Azure AD (MSAL, `@azure/msal-browser` + `@azure/msal-react`, flujo `loginRedirect`). Consume la API a través del **API Gateway local (nginx) en el puerto 8090**, y llama directo a `catalog`/`orders` según el entorno (ver variables abajo).

## Puertos y URLs

| Entorno | URL del frontend | API que consume |
|---|---|---|
| Docker (`docker compose up -d --build`, servicio `frontend`) | `http://localhost` (puerto 80) | `http://localhost:8086` (catalog) y `http://localhost:8087` (orders), directo |
| Desarrollo (`npm run dev`) | `http://localhost:5173` (puerto por defecto de Vite) | `/api/catalog` y `/api/orders` vía el proxy de `vite.config.js`, que reenvía a `localhost:8086`/`:8087` |
| — | — | API Gateway (nginx local, todo el backend): `http://localhost:8090` |

## Variables de entorno

Definidas en `frontend-pedidos360/.env.example` (copiar a `.env` para `npm run dev`; en Docker se pasan como build `args` en `docker-compose.yml`):

- `VITE_API_URL`: URL del BFF (`ms-pedidos360-bff`). Hoy no se usa en ningún componente actual.
- `VITE_CATALOG_URL`: URL directa de `ms-pedidos360-catalog`.
- `VITE_ORDERS_URL`: URL directa de `ms-pedidos360-orders`.

## Comandos

```bash
npm install       # instala dependencias
npm run dev       # servidor de desarrollo (Vite), con HMR y proxy a catalog/orders
npm run build     # build de produccion a dist/
npm run lint      # ESLint
npm run preview   # sirve el build de dist/ localmente
```

### Con Docker (desde la raíz del repo backend)

```bash
docker compose up -d --build
```

Levanta el `frontend` junto con el resto del backend (no necesita `--profile`); queda disponible en `http://localhost`. Internamente compila con Node 20 y lo sirve con nginx (`Dockerfile` + `nginx-local.conf`).

## Login

Usa un usuario de prueba del tenant de Azure AD documentado en el README raíz del repo (sección "Usuarios de prueba"), por ejemplo:

```
admin.test@ejemploduoc123.onmicrosoft.com
```

La contraseña **no se repite aquí**: está en el README raíz, sección de usuarios de prueba.
