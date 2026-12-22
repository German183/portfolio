# Orden de trabajo

## Ramas

| Rama | Para qué sirve |
|---|---|
| `main` | Lo que está publicado. Solo recibe merges desde `develop`. |
| `develop` | Integración: acá se junta todo lo que se va desarrollando. |
| `feature/<nombre>` | Una funcionalidad. Sale de `develop` y vuelve a `develop`. Requiere una historia de usuario (`dai link-us <ID>`). |
| `fix/<nombre>` | Corrección de un bug. Mismo recorrido y mismo requisito que `feature/`. |
| `chore/`, `docs/`, `ci/`, `build/`, `test/`, `refactor/`, `style/` | Trabajo sin historia de usuario. Mismo recorrido. |

## Ciclo de cada cambio

1. Actualizar `develop` y crear la rama: `git switch develop && git pull && git switch -c feature/<nombre>`.
2. Escribir el test, verlo fallar y recién después programar hasta que pase (`npm test`).
3. Hacer commits chicos y con mensaje claro.
4. Hacer un smoke test a mano: recorrer el cambio en el navegador, en celular y escritorio.
5. Subir la rama y abrir una PR **hacia `develop`**. El CI tiene que pasar.
6. Revisar la propia PR (diff completo) antes de mergear.
7. Mergear a `develop` y borrar la rama de la feature.

## Publicar

Cuando lo que hay en `develop` está completo y probado:

1. Abrir una PR `develop` → `main`.
2. Esperar que el CI pase y mergear.
3. Netlify publica `main` automáticamente.

## CI/CD

- **CI** (`.github/workflows/ci.yml`): instala dependencias, genera el sitio y corre los tests en cada PR y en cada push a `develop`.
- **CD** (Netlify): publica `main` en producción, y puede publicar vistas previas de `develop` y de cada PR.
