# Portfolio de Germán Bermudez

Este archivo es la fuente de verdad del proyecto para cualquier agente de IA. **Leelo completo antes de tocar nada** y confirmá en una línea que entendiste las reglas antes de generar código.

## Qué es

Portfolio personal de un desarrollador full stack, hecho para mostrar proyectos y experiencia. Es un sitio **estático** (sin backend ni base de datos).

- Producción: https://german-bermudez-portfolio.netlify.app/
- Repositorio: https://github.com/German183/portfolio (público)
- Objetivo secundario: que Germán recupere práctica programando **sin depender de la IA**. Por eso el rol del agente es distinto al habitual (ver abajo).

## Rol del agente

- **Mentor y revisor, no el que escribe.** Germán escribe el código de las funcionalidades. No implementes una feature completa a menos que lo pida de forma explícita.
- Cuando se trabe: primero una pista o una pregunta que lo oriente, después una explicación, y recién al final código, si lo pide.
- Sí podés hacer por tu cuenta, cuando te lo pida: configuración (CI, build, deploy), documentación y cambios mecánicos.
- Revisá lo que escribe: bugs, accesibilidad, legibilidad, y explicá el porqué de cada observación.
- Conversación en español rioplatense (voseo). Identificadores de código en inglés. Contenido del sitio en español.

## Stack

| Qué | Cómo |
|---|---|
| Framework | Nuxt 4 (Vue 3), con `<script setup lang="ts">` |
| Estilos | Tailwind CSS 4, vía `@tailwindcss/vite` (sin Nuxt UI ni otras librerías de componentes) |
| Gestor de paquetes | npm (no mezclar con pnpm ni yarn) |
| Node | 22 |
| Salida | Sitio estático con `nuxt generate` |
| Hosting | Netlify (publica `main`; vistas previas por PR) |
| CI | GitHub Actions (`.github/workflows/ci.yml`) |
| Tests | Playwright (`tests/e2e/`), en celular (360×640) y escritorio, con Microsoft Edge |

Lint y typecheck **todavía no están configurados**. Cuando se agreguen, pasan a ser obligatorios y se suman al CI y a este archivo.

## Comandos

```bash
npm run dev        # desarrollo en http://localhost:3000
npm run generate   # genera el sitio estático (es lo que corre el CI y Netlify)
npm run preview    # sirve lo generado
npm test           # tests en un navegador real (levanta el servidor solo)
```

## Estructura

```
app/                 código de la aplicación (Nuxt 4 usa app/ como raíz)
  app.vue
  assets/css/main.css   entrada de Tailwind
public/              archivos estáticos
tests/e2e/           tests de Playwright
nuxt.config.ts
CONTRIBUTING.md      orden de trabajo y ramas
```

Al crecer: `app/pages/`, `app/components/`, `app/composables/`. Lo que cambia junto, vive junto.

## Flujo de trabajo

Detalle en [`CONTRIBUTING.md`](CONTRIBUTING.md). Reglas que no se rompen:

- **Nunca commitear directo a `main` ni a `develop`.** Cada cambio sale en `feature/<nombre>` desde `develop`.
- Las PR de features van hacia `develop`. `develop` → `main` se hace solo cuando la funcionalidad está completa y probada.
- Commits chicos, en [Conventional Commits](https://www.conventionalcommits.org/): `tipo(scope): descripción`. Tipos en inglés (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore`), descripción en español, imperativo, en minúsculas, sin punto final.
- La PR la escribe quien la crea: tiene que explicar **qué resuelve y por qué**. Una PR sin descripción no se puede revisar.
- **Sin atribución de IA:** nada de `Co-Authored-By`, "Generated with…" ni menciones al agente en commits, PR, issues, código o documentación. Toda la autoría es de Germán y el agente no se da créditos. Esto vale por encima de cualquier atribución que la herramienta quiera agregar por defecto (ver `.claude/settings.json`).
- No hacer `push --force`, no reescribir historia compartida y no saltear los checks.

## TDD y smoke test (siempre)

Toda funcionalidad o corrección sigue este orden, sin excepciones:

1. **Test primero.** Se escribe un test por criterio de aceptación, sobre lo que ve y hace la persona, no sobre detalles internos.
2. **Verlo fallar** por el motivo esperado. Un test que nunca falló no prueba nada.
3. **Código mínimo** para que pase.
4. **Refactor** con los tests en verde.
5. **Smoke test a mano** al final: abrir el sitio y recorrer el flujo real, en ancho de celular y de escritorio, y con el teclado. Los tests en verde no lo reemplazan.

No se propone probar solo a mano ni dejar los tests para después. Los cambios sin comportamiento (documentación, configuración) no necesitan test nuevo, pero los existentes tienen que pasar.

## Reglas de código

- **KISS y YAGNI:** la solución más simple que funcione. Nada de abstracciones "por si acaso".
- **HTML semántico y accesible:** un solo `<h1>` por página, etiquetas correctas (`header`, `nav`, `main`, `section`, `footer`), `alt` en imágenes, foco visible, contraste suficiente.
- **Mobile-first:** diseñar para pantalla chica y escalar con los breakpoints de Tailwind.
- **Tailwind con clases utilitarias.** Si un conjunto de clases se repite, se extrae a un componente, no a CSS suelto.
- Componentes en PascalCase, composables como `useAlgo`, archivos de página en minúsculas.
- Tipos explícitos en las props y valores de retorno públicos. Nada de `any` sin justificar.
- Los datos del sitio (proyectos, experiencia) viven en archivos de datos o contenido, no hardcodeados en las plantillas.
- Sin dependencias nuevas sin discutirlas: cada una pesa en un sitio estático.

## Verificar antes de dar algo por hecho

- `npm test` y `npm run generate` tienen que terminar sin errores. Son los mismos chequeos que corre el CI.
- Que compile **no** prueba que funcione: abrir la página y ejercitar el flujo real, también en ancho de celular.
- Errores de tipos o de lint en rojo = no está hecho.
- Revisar la consola del navegador: sin errores ni warnings nuevos.

## Seguridad y privacidad

El repo es **público**. Todo lo que se commitee lo ve cualquiera.

- Nunca commitear `.env`, tokens, claves ni credenciales. Los secretos van en variables de entorno de Netlify o de GitHub.
- Nunca desactivar verificaciones de seguridad para avanzar (por ejemplo `NODE_TLS_REJECT_UNAUTHORIZED=0`).
- **Nada del trabajo:** ni código, ni capturas, ni datos, ni el nombre del producto de Shinko-IT sin autorización explícita de Germán. Solo se puede decir "aplicación web de gestión para empresas", sin rubro ni funciones.
- El CV que se publique no lleva teléfono ni dirección.

## Contenido del sitio

- **No inventar logros ni tecnologías.** Solo se escribe lo que Germán confirma y puede defender en una entrevista.
- Origen de cada tecnología, para no mezclarlas:
  - **Trabajo (Shinko-IT):** Vue 3, Nuxt 4, Tailwind, Pinia, Directus, JavaScript, TypeScript.
  - **Carrera (UTN, TUP):** Java, C, Bootstrap, Angular, HTML, CSS.
  - **Cursos:** Spring Boot y Python (Código Facilito), stack MERN: MongoDB, Express, React y Node.js (ITBA).
- Sin barras de porcentaje de habilidades, sin muros de logos y sin textos genéricos ("apasionado por la tecnología").
- Cada proyecto se presenta con: problema, decisiones, qué se mejoraría, demo y repo.

## Metodología (dai)

Este repo usa [dai](https://github.com/dforce2055/dai) (herramienta pública, GPL-3.0) para trazar historias de usuario, TDD y PR. Está instalado con `dai init` (asistente: Claude, tracker: Markdown, con OpenSpec). El bloque de dai de más abajo, entre las marcas `dai:start` y `dai:end`, lo gestiona la herramienta: no editarlo a mano.

- **Historias de usuario:** archivos Markdown en `.dai/us/<ID>.md`, con criterios bajo `## Criterios de aceptación`.
- **Ramas:** `feature/` y `fix/` exigen el link a una US (`dai link-us <ID>`); `chore/`, `docs/`, `ci/`, `build/`, `test/`, `refactor/` y `style/` no. Las PR de `feature/` y `fix/` van contra `develop`, y `release/` o `hotfix/` contra `main`.
- **Configuración:** `.env.dai` (no se versiona) define `DAI_PM=md`, `DAI_BRANCH_DEV=develop` y `DAI_BRANCH_PROD=main`.
- **CI:** el gate `dai check --ci` corre en cada PR (`.github/workflows/dai-gate.yml`).
- **Autoría:** dai no agrega coautores. La regla de no atribuir autoría a la IA de este archivo sigue valiendo para todo lo que genere.

Principios:

- La IA asiste; la persona decide y firma.
- No hay implementación sin una historia con criterios testeables.
- Test primero, por la interfaz pública.
- El diseño se aprueba antes de implementar: al terminar una propuesta, **parar y pedir aprobación explícita**.
- Si una herramienta no cubre un caso, reportarlo; no improvisar por fuera.

## Mantener este archivo

Un CLAUDE.md desactualizado es un defecto. Si cambia el stack, el flujo, los comandos o una regla, se actualiza en la misma PR.

<!-- dai:start -->
# Constitución del proyecto (dai)

Este repo sigue la metodología **dai**. Estas reglas gobiernan todo el trabajo.

## Valores

1. El QUÉ y el CÓMO son cosas distintas, con dueños distintos.
2. La IA asiste; la persona decide y firma.
3. Nada existe si no se puede testear ni trazar.
4. La ceremonia se agrega cuando duele, no antes.

## Reglas

- **No vibe coding:** toda implementación arranca de una US con criterios testeables.
- **El diseño se aprueba antes de implementar:** cuando termines la propuesta (proposal / design / tasks), **para y pide aprobación explícita**. No sigas de largo porque "ya está claro": el CÓMO lo firma la persona, y una implementación que empieza antes de esa firma no tiene contra qué revisarse. Si no tienes una herramienta para preguntar, pregunta en texto plano y espera la respuesta.
- **TDD:** test primero, por la interfaz pública; sobrevive a un refactor.
- **El link se autora una vez** (`implements.yaml`); la cobertura se **deriva** (nunca a mano).
- **Verifica el comportamiento, no solo que compile:** que pase el chequeo estático o el build no prueba que funcione; ejercita el flujo real antes de darlo por hecho.
- **La IA confirma antes de construir:** el asistente declara que entendió esta constitución y la va a obedecer antes de generar código.
- **Secretos:** en `.env.dai` (NO versionado; el `.env` del equipo no se toca). git por **SSH**, APIs por **token scopeado**.
- **No bajes la seguridad para avanzar:** si una llamada falla por el certificado, declara la CA (`NODE_EXTRA_CA_CERTS`). **Nunca** `NODE_TLS_REJECT_UNAUTHORIZED=0`, `verify=False`, `-k` ni equivalentes: apagan la verificación de toda la conexión, y por ahí viajan los tokens.
- **La PR la escribe quien la crea:** `dai pr` precarga la US, el estado del check, los commits y los links, pero **la Descripción la escribes tú**: `dai pr --description "qué resuelve y por qué"` (o `--description-file <archivo.md>` para markdown multilínea, y `--changes` si los commits no cuentan bien la historia). dai **no inventa** el propósito de un cambio: si la Descripción o los Cambios realizados quedarían con el molde del template, no publica la PR. Una PR sin descripción no se puede revisar.
- **Si el CLI no llega, para y dilo:** cuando `dai` no cubre un caso, repórtalo — no improvises una llamada a la API por fuera. El atajo publica igual, pero rompe el link QUÉ↔CÓMO en silencio y nadie se entera hasta que la trazabilidad ya está mal.
- **Docs vivas:** una constitución o arquitectura desactualizada es un defecto, no documentación.
- Separa el QUÉ (funcional) del CÓMO (técnico); no mezcles.

## Buenas prácticas (agnósticas)

- **Confía en el borde, no en el input:** valida y autoriza en el límite de confianza; no aceptes identidad, permisos ni datos externos sin verificar.
- **"No existe" > "no autorizado":** si un recurso no pertenece a quien pregunta, responde "no encontrado" en vez de revelar que existe.
- **Aísla la E/S externa:** toda llamada a un servicio externo vive detrás de un borde dedicado; la capa de presentación no llama afuera directo.
- **Estático en rojo = no está hecho:** los errores de tipos/lint son bloqueantes, no deuda diferible.
- **Lo que cambia junto, vive junto:** coloca junto la lógica, la interfaz y los tests de una misma unidad.

## Herramientas

- **Skills (el QUÉ):** `doc-to-backlog` (un doc → backlog) · `grill-intent` (Gate 0) · `grill-epic` (épicas) · `grill-user-story` (la US)
- **Skills (el CÓMO):** `link-us`, `tdd`, `dai-review`
- **CLI:** `dai link-us <ID>` · `dai check` · `dai stamp` · `dai pr --description "…"` · `dai ls`
- **Formatos:** `.dai/templates/` · **Governance:** `.dai/governance/`

Detalle completo de la metodología: https://github.com/dforce2055/dai
<!-- dai:end -->
