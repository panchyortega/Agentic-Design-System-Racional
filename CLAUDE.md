# CLAUDE.md — Agentic Design System Racional

Contexto para retomar este proyecto sin conversación previa. Léelo completo antes de hacer cualquier cosa.

## Qué es esto

Design system de Racional (fintech chilena) construido con un flujo AI-asistido: Claude Code lee componentes desde Figma vía MCP y los implementa siguiendo las convenciones del proyecto. El objetivo es explorar ese flujo de trabajo, no solo construir el sistema.

**Figma:** `https://www.figma.com/design/8iuoi6KXkQt3fZIZCMDQhk/UI-Components-Racional`
**File key para MCP:** `8iuoi6KXkQt3fZIZCMDQhk`

## Stack y convenciones

- React 19 + TypeScript 6 + Vite 8
- **Estilos: CSS Custom Properties puras.** Sin Tailwind, sin CSS Modules, sin styled-components
- Clases CSS: BEM-like (`.btn`, `.btn--primary`, `.btn__content`)
- Estados hover/pressed/disabled van en CSS con pseudoclases, nunca como clases JS

## Arquitectura de tokens

Tres capas, todas en `src/tokens/tokens.css`:

1. **Primitivos** — valores base (`--font-size-0`, `--space-008`, `--border-radius-full`)
2. **Semánticos** — adaptativos por tema (`--background-primary`, `--content-disabled`, `--border-strong`)
3. **Componente** — tokens específicos por componente (`--btn-primary-bg`, `--btn-outlined-stocks-text`)

Escala de tipografía: **ascendente** en CSS (`--font-size-0` = 12px, `--font-size-3` = 18px). Figma usa la escala **inversa** (`/0` = 18px, `/3` = 12px). Hay que mapear al traducir.

Los tokens de dark mode van en `[data-theme="dark"]` y en `@media (prefers-color-scheme: dark)` con el mismo contenido.

## Estructura de archivos

```
src/
├── tokens/
│   ├── tokens.css       ← fuente de verdad CSS (primitivos + semánticos + componente)
│   ├── primitive.ts     ← colores y escalas en TS
│   └── semantic.ts      ← tokens semánticos en TS
├── foundations/         ← vacío, próximo paso
├── components/
│   └── Button/          ← único componente implementado
│       ├── Button.tsx
│       ├── Button.css
│       ├── Button.types.ts
│       └── index.ts
├── styles/              ← vacío
├── index.css            ← importa tokens.css + estilos base
└── App.tsx              ← showcase temporal
```

## Button — lo que ya está hecho

**Variantes:** `primary` | `secondary` | `terciary` | `outlined` | `outlined-stocks` | `outlined-brand`

**Tamaños:** `xsmall` (28px) | `small` (36px) | `medium` (48px) | `large` (52px)

**Props:** `label` (req), `variant`, `size`, `loading`, `disabled`, `leadingIcon`, `trailingIcon`, + todos los atributos HTML nativos de `<button>`

**Decisiones de diseño fijas:**
- Primary = siempre fondo blanco (#FFF), texto negro — diseñado para superficies oscuras. En light mode se ve "invisible", eso es intencional (dark-first system)
- Secondary = siempre fondo #181A1C, texto blanco
- Terciary = siempre fondo #363C43, texto blanco
- Los tres anteriores son colores **fijos** (no cambian con el tema). Solo los `outlined-*` son adaptativos
- **"Terciary"** — así está escrito en Figma y en el código (no "tertiary"). Mantener ese spelling

## Flujo para agregar componentes desde Figma

1. URL Figma → extraer `fileKey` y `nodeId` (ej: `node-id=146-261` → `146:261`)
2. Llamar `get_design_context` con esos parámetros y `clientFrameworks: "react"`, `clientLanguages: "typescript,css"`
3. Si el nodo es un frame grande, Figma devuelve solo metadata con IDs de subnodos → llamar `get_design_context` en cada subnodo relevante individualmente
4. El código de Figma viene en Tailwind → convertirlo a CSS Custom Properties del proyecto
5. Agregar tokens nuevos al final de `:root` en `tokens.css` (antes de los overrides de dark mode)
6. Crear `src/components/NombreComponente/` con 4 archivos: `.tsx`, `.css`, `.types.ts`, `index.ts`

## Comandos

```bash
npm run dev      # localhost:5173
npm run build    # tsc + vite build (usar para verificar que compila)
npm run lint
```

## Estado actual y próximos pasos

**Hecho:**
- Sistema de tokens completo (primitivos + semánticos + tokens de Button)
- Componente Button con 6 variantes × 4 tamaños × todos los estados

**Próximo:**
- Más componentes desde Figma (Input, Typography, Badge, Card...)
- Reemplazar `App.tsx` por una página de showcase/documentación real
- Explorar Figma Code Connect para mantener la sincronización bidireccional

## Notas de contexto

- El branch de deploy es `gh-pages`
- Este repo existe para explorar el flujo humano-AI en design systems, no solo para construir el sistema en sí
- Racional tiene categorías de contenido: stocks (violeta), money (magenta), brand/scandal (teal/verde). Esos colores tienen tokens específicos
