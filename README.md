# Mistika de Luz

Vidriera digital para el showroom de carteras, perfumes y accesorios en Puerto Madryn. MVP con React, TypeScript y Vite. Listo para Vercel o Cloudflare Workers con assets estáticos.

## Empezar

Recomendado: Node.js 24 LTS y npm.

```sh
npm ci
npm run dev
```

Abrir la dirección que imprime Vite. Para una compilación de producción:

```sh
npm run build
npm run preview
```

## Qué funciona

- Diseño adaptable a celular y escritorio, navegación y preguntas desplegables.
- Colección real por categorías, búsqueda, detalle y enlaces a publicaciones originales.
- Favoritos persistidos en este navegador. No se envían a un servidor.
- Consultas contextualizadas y coordinación de visitas por WhatsApp.
- Publicaciones reales seleccionadas y servicio de Instagram listo para conectar la cuenta autorizada.
- Fallback local: la web sigue mostrando contenido si no hay token, si vence o si falla Meta.
- Una única nota de versión de muestra en el pie. Se evita la indexación hasta confirmar los datos.

## Datos y contenido

- `src/lib/business.ts`: contacto, dirección, categorías y selección de productos.
- `src/lib/instagram.ts`: publicaciones reales seleccionadas como respaldo.
- `public/images/`: imágenes de las publicaciones públicas de la cuenta comercial indicadas en `docs/FUENTES.md`.
- `src/App.tsx`: presentación, showroom y preguntas frecuentes.

No hay precios, horarios, testimonios, certificaciones ni stock inventados. El showroom presenta la dirección y la modalidad de visita, sin una fotografía ni un monograma inventados. La colección muestra selecciones de publicaciones, no un inventario.

No hay panel administrativo ni base de datos en esta versión. Para cambiar la selección editamos los archivos anteriores y volvemos a desplegar. Las novedades pueden actualizarse desde Instagram al conectar la integración oficial. La API nunca crea productos de catálogo a partir de publicaciones.

## Instagram

Sin configuración, las novedades muestran publicaciones reales seleccionadas. Para recibir las nuevas publicaciones automáticamente hay que autorizar la cuenta profesional de la dueña en una aplicación de Meta y configurar **en el servidor**:

```dotenv
INSTAGRAM_ACCESS_TOKEN=token_autorizado
INSTAGRAM_USER_ID=id_numerico_de_la_cuenta
INSTAGRAM_API_VERSION=v27.0
```

El token no se solicita al visitante ni se incluye en el frontend. No usar variables con prefijo `VITE_` para credenciales. No subir `.env` ni `.dev.vars` a GitHub.

El endpoint `GET /api/instagram` devuelve hasta seis publicaciones recientes. Usa la miniatura para videos. La caché pública admite hasta 15 minutos de demora, y más contenido anterior mientras se revalida. Los tokens requieren mantenimiento y renovación según Meta. La integración está probada con respuestas simuladas; todavía no fue autorizada ni probada con la cuenta real.

## Validación

```sh
npm test
npm run build
npm run test:browser
npx wrangler deploy --dry-run
```

Las pruebas de navegador usan Microsoft Edge instalado y contextos de prueba aislados. Si no tenés Edge, instalá Chromium con `npx playwright install chromium` y quitá `channel: 'msedge'` de `playwright.config.ts`.

Ver [instrucciones de despliegue](docs/DESPLIEGUE.md), [fuentes](docs/FUENTES.md) y [plan del MVP](docs/PLAN.md).
