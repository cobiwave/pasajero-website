# PASAJERO STUDIO

Sitio web de PASAJERO STUDIO: https://www.pasajero.studio

Está hecho con Next.js y React. Los videos de la home y las entrevistas se administran con [Payload CMS](https://payloadcms.com), que guarda los datos en Neon (Postgres) y los archivos en Vercel Blob. Las fotos de `/archivo` vienen de Cloudinary.

## Empezar

Necesitas Node 26.15.1 (la versión está en `.nvmrc`) y pnpm.

1. Crea un archivo `.env.local` con las variables de la sección siguiente.
2. Instala y arranca:

   ```bash
   nvm use
   pnpm install
   pnpm dev
   ```

3. Abre http://localhost:3000. El panel está en http://localhost:3000/admin.

## Variables de entorno

| Variable                | Para qué sirve                              |
| ----------------------- | ------------------------------------------- |
| `DATABASE_URL`          | Conexión a Neon; en local, la rama `dev`    |
| `PAYLOAD_SECRET`        | Firma las sesiones de `/admin`              |
| `BLOB_READ_WRITE_TOKEN` | Acceso al Blob con los videos y pósters     |
| `CLOUDINARY_CLOUD_NAME` | Cuenta de Cloudinary con las fotos          |
| `CLOUDINARY_API_KEY`    | Clave de Cloudinary                         |
| `CLOUDINARY_API_SECRET` | Clave secreta de Cloudinary y de su webhook |

No uses en local los valores de producción: lo que cambies probando cambiaría también el sitio publicado.

## Editar el contenido

- **Videos de la home:** en https://www.pasajero.studio/admin, sin tocar código. Arrastra las filas para cambiar el orden. Los cambios aparecen al recargar la home una o dos veces.
- **Entrevistas:** en el mismo panel. Se ordenan solas por número de episodio, con el más nuevo primero. El preview es opcional: sin él se ve la imagen de portada.
- **Fotos de `/archivo`:** en la carpeta `archivo` de Cloudinary.
- **`/estudio`:** en el código, dentro de `app/(frontend)/`.

## Comandos

| Comando                                | Qué hace                                     |
| -------------------------------------- | -------------------------------------------- |
| `pnpm dev`                             | Arranca el sitio en local                    |
| `pnpm build`                           | Crea la versión de producción                |
| `pnpm lint`                            | Revisa el código                             |
| `pnpm payload generate:types`          | Actualiza los tipos al cambiar una colección |
| `pnpm payload migrate:create <nombre>` | Crea la migración de un cambio en los campos |

## Publicar

1. Crea una rama y abre un PR hacia `main`. Vercel genera un sitio de prueba para cada PR.
2. Al hacer el merge, Vercel publica el sitio. El build (`pnpm run ci`) aplica antes las migraciones pendientes.

Si cambias los campos de una colección, incluye su migración en el mismo PR.

Los commits siguen [Conventional Commits](https://www.conventionalcommits.org). La arquitectura y las convenciones del código están en [CLAUDE.md](CLAUDE.md).
