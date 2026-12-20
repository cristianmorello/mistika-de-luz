# Despliegue

## Opción recomendada: Vercel

1. Importar `cristianmorello/mistika-de-luz` desde GitHub en Vercel.
2. Elegir la rama `main`.
3. Usar **Framework preset: Vite**.
4. **Root directory:** raíz del repositorio (`./`).
5. **Install command:** `npm ci`.
6. **Build command:** `npm run build`.
7. **Output directory:** `dist`.
8. **Node.js:** 24.x.
9. Desplegar. `vercel.json` configura el sitio y el endpoint de Instagram se toma de `api/instagram.js`.

Para el MVP no hace falta configurar variables de entorno. La web y las consultas funcionan con las publicaciones de respaldo.

Alternativa desde la terminal:

```sh
npm ci
npm run build
npx vercel
npx vercel --prod
```

La CLI solicitará iniciar sesión y seleccionar proyecto/cuenta. Si queremos el feed automático, agregar las tres variables descritas abajo en **Settings → Environment Variables**, para Production y Preview según corresponda, y volver a desplegar.

## Cloudflare Workers con assets estáticos

El repositorio incluye `wrangler.jsonc` y `cloudflare/worker.mjs`. La web estática y la ruta de Instagram se despliegan juntas.

Desde la terminal:

```sh
npm ci
npx wrangler login
npm run cf:deploy
```

El comando compila a `dist` y despliega el Worker `mistika-de-luz`. Cloudflare devuelve la URL `workers.dev` correspondiente a tu cuenta.

Desde Workers & Pages → Create → Import a repository / Connect to Git:

- Repositorio: `cristianmorello/mistika-de-luz`.
- Rama: `main`.
- Directorio raíz: `/`.
- Build command: `npm run build`.
- Deploy command: `npx wrangler deploy`.
- Node: 24.x en el entorno de build.
- Assets: ya definidos en `wrangler.jsonc` como `./dist`.

Usar el flujo de **Workers**, no subir solamente `dist` a Pages, si se quiere conservar la ruta dinámica de Instagram. Subir solo los archivos estáticos deja disponible la selección de respaldo, pero no el feed automático.

Para probar localmente la misma configuración de Cloudflare:

```sh
npm run cf:dev
```

## Activar el feed real de Instagram

Hace falta una cuenta profesional y una aplicación de Meta con Instagram API con Instagram Login, con acceso autorizado a **@mist.ikadeluz**. Para el caso de una cuenta propia/administrada, seguir el flujo de configuración y generación de token del panel de Meta. Si la aplicación sirve cuentas de terceros pueden aplicar revisión y permisos adicionales.

Variables del servidor:

| Variable                 | Valor                                                                   |
| ------------------------ | ----------------------------------------------------------------------- |
| `INSTAGRAM_ACCESS_TOKEN` | Token de la cuenta comercial autorizada. Mantener secreto.              |
| `INSTAGRAM_USER_ID`      | ID numérico de esa cuenta recibido de Meta. No es el nombre de usuario. |
| `INSTAGRAM_API_VERSION`  | `v27.0`, configurable para futuras actualizaciones.                     |

En Cloudflare, cargar secretos mediante entradas interactivas:

```sh
npx wrangler secret put INSTAGRAM_ACCESS_TOKEN
npx wrangler secret put INSTAGRAM_USER_ID
```

La versión ya está declarada en `wrangler.jsonc`. Para desarrollo local, crear `.dev.vars` con esas variables. En Vercel usar Environment Variables y redeploy.

Verificar `https://TU-DOMINIO/api/instagram`: `source: "instagram"` y una lista de publicaciones indican que la consulta fue exitosa. `source: "selection"` indica configuración ausente; `"unavailable"` indica fallo al consultar Meta. El token jamás aparece en esa respuesta. Si Meta devuelve una lista vacía, la web conserva el contenido seleccionado.

La interfaz de desarrollo Vite usa las publicaciones de respaldo. Para ejecutar la API en local usar Cloudflare o `npx vercel dev`. No hace falta pegar tokens para probar la apariencia.

## Antes de pasar de muestra a sitio definitivo

- Confirmar dirección, teléfono, página oficial, categorías y autorización para usar las imágenes.
- Revisar la versión entregada con la dueña y conectar Instagram si desea actualización automática.
- Sustituir la nota de muestra del pie en `src/App.tsx`.
- Quitar `noindex,nofollow` de `index.html` y cambiar `public/robots.txt` a `Allow: /`.
- Configurar el dominio en Vercel o Cloudflare. Agregar URL canónica y sitemap cuando se conozca el dominio definitivo.
- Si el sitio se aloja en Vercel y el DNS está en Cloudflare, copiar exactamente los registros que indique Vercel; usar inicialmente DNS only para esos registros.
- No completar medios de pago, envíos ni horarios sin confirmarlos.

## Documentación oficial

- [Vite en Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Cloudflare Workers con assets estáticos](https://developers.cloudflare.com/workers/static-assets/)
- [Inicio de Instagram API con Instagram Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started/)
- [Autorización y duración de tokens](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login)
