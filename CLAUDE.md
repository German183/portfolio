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

Lint, typecheck y tests **todavía no están configurados**. Cuando se agreguen, pasan a ser obligatorios y se suman al CI y a este archivo.

## Comandos

```bash
npm run dev        # desarrollo en http://localhost:3000
npm run generate   # genera el sitio estático (es lo que corre el CI y Netlify)
npm run preview    # sirve lo generado
```

## Estructura

```
app/                 código de la aplicación (Nuxt 4 usa app/ como raíz)
  app.vue
  assets/css/main.css   entrada de Tailwind
public/              archivos estáticos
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

- `npm run generate` tiene que terminar sin errores. Es el mismo chequeo que corre el CI.
- Que compile **no** prueba que funcione: abrir la página y ejercitar el flujo real, también en ancho de celular.
- Errores de tipos o de lint en rojo = no está hecho.
- Revisar la consola del navegador: sin errores ni warnings nuevos.

## Seguridad y privacidad

El repo es **público**. Todo lo que se commitee lo ve cualquiera.

- Nunca commitear `.env`, tokens, claves ni credenciales. Los secretos van en variables de entorno de Netlify o de GitHub.
- Nunca desactivar verificaciones de seguridad para avanzar (por ejemplo `NODE_TLS_REJECT_UNAUTHORIZED=0`).
- **Nada del trabajo:** ni código, ni capturas, ni datos, ni el nombre del producto de Shinko-IT sin autorización explícita de Germán. Se puede describir como "plataforma SaaS de compras multiempresa".
- El CV que se publique no lleva teléfono ni dirección.

## Contenido del sitio

- **No inventar logros ni tecnologías.** Solo se escribe lo que Germán confirma y puede defender en una entrevista.
- Origen de cada tecnología, para no mezclarlas:
  - **Trabajo (Shinko-IT):** Vue 3, Nuxt 4, Tailwind, Pinia, Directus.
  - **Carrera (UTN, TUP):** Java, C, Bootstrap, Angular.
  - **Cursos:** Spring Boot y Python (Código Facilito), React (ITBA).
- Sin barras de porcentaje de habilidades, sin muros de logos y sin textos genéricos ("apasionado por la tecnología").
- Cada proyecto se presenta con: problema, decisiones, qué se mejoraría, demo y repo.

## Metodología (dai)

Se va a usar [dai](https://github.com/dforce2055/dai) (herramienta pública, GPL-3.0) para trazar historias de usuario, TDD y PR. **Todavía no está instalada.** Cuando se instale con `dai init`, el bloque de dai se agrega solo a este archivo entre las marcas `dai:start` y `dai:end`: no editarlo a mano.

Principios que valen desde ya:

- La IA asiste; la persona decide y firma.
- No hay implementación sin una historia con criterios testeables.
- Test primero, por la interfaz pública.
- El diseño se aprueba antes de implementar: al terminar una propuesta, **parar y pedir aprobación explícita**.
- Si una herramienta no cubre un caso, reportarlo; no improvisar por fuera.

## Mantener este archivo

Un CLAUDE.md desactualizado es un defecto. Si cambia el stack, el flujo, los comandos o una regla, se actualiza en la misma PR.
