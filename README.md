# La Materia

Aplicación web instalable (PWA), vertical 9:16, para aprender átomos, moléculas e iones.

Autor: **Dr. Pedro González Beermann**, Universidad Autónoma de Chiriquí, Panamá, 2026.

## Contenido

- **Tutorial**: ocho temas ilustrados y narrados (teoría atómica, proporciones definidas, proporciones múltiples, estructura del átomo, radiactividad, número atómico, masa e isótopos, moléculas, iones).
- **Practicar**: problemas al azar en tres niveles, con pista, diagnóstico del error y solución paso a paso.
- **Piensa**: retos de pensamiento crítico (decide y justifica, encuentra el error, argumenta).
- **Construye**: constructor de átomos e iones con misiones.

## Publicar

`docker build -t materia . && docker run -p 8080:80 materia`. La construcción descarga el modelo de voz. En Dokploy: Build Type *Dockerfile*, puerto 80 y dominio con HTTPS.

Al cambiar un archivo, sube el número de `VERSION` en `sw.js` para que los teléfonos reciban la actualización.

## Licencias de terceros

Tipografía Rubik (SIL OFL 1.1). Voz: Piper con el modelo `es_MX-claude-high` (Apache 2.0). Ver `fonts/` y la pantalla de créditos.
