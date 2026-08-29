# Catálogo de Deportes
En el data.js hay un array de 10 elementos con productos deportivos (pelotas, calzado, raquetas, bicicleta, etc), cada uno con su imagen, descripción corta, marca y dos comentarios (uno positivo y uno negativo). NOTA: el buscador filtra por el texto tal cual está escrito.

## Cómo correrlo
```bash
cd catalogo-deportes
npm install
npm run dev
```

## Cumplimiento de requisitos
- `react-router-dom` en `package.json`, árbol envuelto en `<BrowserRouter>` (`src/main.jsx`).
- `src/data.js`: 10 productos con `id`, `nombre`, `descripcion`, `imagen`.
- Rutas: `/`, `/catalogo`, `/catalogo/:id`, `/catalogo/:id/comentarios` (anidada con `<Outlet />`), `/nosotros`, `*` (404).
- Navbar con `NavLink` (resaltado vía `Menu` de antd según ruta activa).
- Botón "volver" con `useNavigate()` en `Detalle.jsx` (no es un `<Link>`).
- Manejo de id inexistente con `Result status="404"`.
- Buscador en `/catalogo` con `useSearchParams` (`?buscar=texto`).
- Toda la estética usa componentes de `antd` (Layout, Menu, Card, Input, Result, etc).
