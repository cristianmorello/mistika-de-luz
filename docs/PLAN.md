# Plan de trabajo del MVP

1. Preparar repositorio y datos comerciales de referencia.
2. Reunir las fotos públicas de @mist.ikadeluz, documentar origen y preparar identidad visual de la web. La dueña solo continúa publicando fotos y novedades.
3. Construir portada, categorías, colección con búsqueda y favoritos, detalle, showroom, preguntas frecuentes y contacto por WhatsApp.
4. Incorporar publicaciones reales seleccionadas y un endpoint para las nuevas publicaciones, con integración oficial y fallback cuando falten credenciales o falle Meta.
5. Preparar configuración para Vercel y Cloudflare Workers, documentación y pruebas.
6. Validar la compilación, lógica y recorridos en móvil/escritorio. Revisar imágenes y desbordamientos.
7. Subir el código a GitHub y entregar comandos para desplegar.

## Pendientes externos

- Autorizar la cuenta comercial en Meta y cargar sus secretos en el proveedor elegido.
- Validar dirección y material con la titular antes de producción.
- Conectar Instagram, Facebook y WhatsApp desde sus configuraciones. La web no altera las cuentas ni publica en ellas.
- Actualizar el catálogo antiguo de Linktree; no se modifica desde este proyecto.
- Reemplazar la línea de enlace pendiente del PDF por la URL que devuelva el despliegue.

## Comprobaciones realizadas

- Compilación de producción completada con TypeScript y Vite.
- 10 pruebas de lógica: filtros, consultas, validación de publicaciones y manejo del servicio de Instagram.
- 6 recorridos en navegador, entre móvil y escritorio: búsqueda, categorías, favoritos persistidos, detalle, WhatsApp, menú, preguntas, imágenes y feed con respuesta simulada.
- Revisión visual de escritorio y celular; sin desbordamiento horizontal en los tamaños probados.
- Empaquetado de Cloudflare Workers con `wrangler deploy --dry-run` y comprobación local de web, imágenes y `GET /api/instagram`. Otros métodos devuelven 405.
- Auditoría de dependencias sin vulnerabilidades reportadas al momento de la entrega.
- La conexión a la cuenta real de Instagram y el despliegue en un proveedor requieren los accesos indicados en la guía.

## Alcance

Esta entrega es una vidriera funcional, no una tienda con cobros ni control de ventas. Las selecciones se editan en el código. Los favoritos son locales. No se agregó un panel con falsa persistencia ni una sincronización que se presente como activa sin autorización de Meta.
