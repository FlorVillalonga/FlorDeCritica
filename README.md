# Flor de Critica

MVP de una app web para reseñar peliculas, series y libros con una identidad editorial sencilla.

## Concepto

Flor de Critica es una comunidad de reseñas donde cada obra tiene tres capas:

- Una ficha clara con tipo, genero, descripcion y puntuacion promedio.
- Un espacio de reseñas rapidas con estrellas y comentarios.
- Un hilo de debate para conversar con otros usuarios sobre esa obra.

El primer rol especial es el de administradora. La administradora puede cargar peliculas, series y libros desde la propia interfaz. En una siguiente etapa, cada obra podria tener portada, pagina publica individual, buscador avanzado, perfiles de usuario y base de datos PostgreSQL conectada a un backend real.

## MVP actual

Este primer prototipo funciona en el navegador con `localStorage`, sin backend todavia. Incluye:

- Registro e inicio de sesion.
- Alta de obras por parte de la administradora.
- Importacion de titulos desde APIs publicas externas.
- Catalogo inicial ampliado con peliculas, series y libros de muestra.
- Catalogo filtrable por peliculas, series y libros.
- Puntuacion de 1 a 5 estrellas.
- Comentarios por obra.
- Hilo de debate por obra.
- Vista de detalle al seleccionar una obra.

## Como probarlo

Opcion directa:

1. Abrir `index.html` en el navegador.
2. Crear una cuenta. La primera cuenta registrada queda como administradora del prototipo.

Opcion con servidor local:

```bash
python -m http.server 4173
```

Luego abrir:

```text
http://localhost:4173
```

## PostgreSQL

La carpeta `database/` incluye un primer `schema.sql` pensado para la version con backend.

Tablas principales:

- `users`
- `works`
- `ratings`
- `comments`
- `threads`
- `thread_messages`

## Git

El repo local esta conectado a:

```text
https://github.com/FlorVillalonga/FlorDeCritica.git
```

No se hizo ningun push.
