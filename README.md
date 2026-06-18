# Agentic Design System — Racional

> Un experimento de diseño de sistemas asistido por IA. Construimos el design system de Racional explorando hasta dónde llega la colaboración humano–AI en un flujo de trabajo real.

---

<details open>
<summary><strong>🧭 Contexto general — qué estamos haciendo y por qué</strong></summary>

<br>

Este repo es parte de una exploración práctica: ¿se puede construir un design system real usando IA como co-piloto activo, no solo como autocomplete?

La idea surgió de Racional, una fintech que necesitaba sistematizar su UI. En vez de hacer el proceso tradicional (diseñador → dev → documentación), estamos probando un flujo donde Claude Code lee directamente desde Figma, interpreta los tokens de diseño, y genera componentes en código que ya siguen las convenciones del proyecto.

**Lo que estamos explorando:**
- Flujo Figma → código asistido por MCP (Model Context Protocol)
- Mantener un sistema de tokens que vive en ambos lados (Figma y CSS)
- Qué decisiones de diseño/arquitectura se pueden delegar a la IA y cuáles no

**Estado actual:** estamos en la fase de construcción inicial. El sistema de tokens está definido y el primer componente (Button) está implementado con todas sus variantes, tamaños y estados.

**Próximos pasos naturales:**
- Más componentes (Input, Typography, Card, Badge...)
- Una página de showcase/documentación que reemplace el App.tsx temporal
- Explorar Code Connect para mantener Figma y código sincronizados

No es un proyecto de producción (todavía). Es una prueba de concepto con intención de convertirse en algo real si el flujo de trabajo se valida.

</details>

---

<details>
<summary><strong>🎨 Para diseñadores — cómo está conectado Figma con el código</strong></summary>

<br>

### El archivo Figma

Todo parte de este archivo: **[UI Components Racional en Figma](https://www.figma.com/design/8iuoi6KXkQt3fZIZCMDQhk/UI-Components-Racional)**

Es la fuente de verdad de diseño. Cuando se agrega o modifica un componente en Figma, Claude puede leerlo directamente vía MCP y traducirlo a código manteniendo los tokens exactos.

### Cómo viajan los tokens de Figma al código

Los tokens en Figma usan nombres como `button/background/primary/default`. En código se convierten a CSS custom properties con guiones: `--btn-primary-bg`. La jerarquía es:

```
Figma token                          →   CSS variable
─────────────────────────────────────────────────────
button/background/primary/default    →   --btn-primary-bg
button/content/outlined-stocks       →   --btn-outlined-stocks-text
border/radius/border-radius-full     →   --border-radius-full
space/space-016                      →   --space-016
```

### Sistema de tokens en capas

```
Primitivos   → colores base, escala de tipografía, espaciado
     ↓
Semánticos   → background-primary, content-disabled, border-hover...
     ↓
Componente   → btn-primary-bg, btn-outlined-stocks-text...
```

### Variantes del Button (implementadas)

| Variante | Uso | Dónde funciona mejor |
|---|---|---|
| `primary` | CTA principal | Sobre fondos oscuros |
| `secondary` | CTA fuerte en contexto claro | Cualquier superficie |
| `terciary` | Acción secundaria | Superficies oscuras |
| `outlined` | Acción neutral sin peso visual | Fondos oscuros |
| `outlined-stocks` | Acciones relacionadas a inversiones | Contexto de stocks |
| `outlined-brand` | Acciones de marca Racional | Contexto de marca |

> **Nota sobre `primary`:** el diseño es dark-first. El botón primary es siempre blanco, diseñado para resaltar sobre fondos oscuros. En light mode se "fusiona" con el fondo — eso es intencional en el sistema original.

### Tamaños

| Tamaño | Alto | Tipografía | Ícono | Uso sugerido |
|---|---|---|---|---|
| `xsmall` | 28px | 12px | 16px | Tags, filtros inline |
| `small` | 36px | 14px | 16px | Tablas, listas compactas |
| `medium` | 48px | 16px | 24px | Default — la mayoría de contextos |
| `large` | 52px | 18px | 24px | Pantallas de entrada, CTA hero |

### Estados

Cada variante tiene: Default → Hover → Pressed → Disabled → Loading (spinner).

</details>

---

<details>
<summary><strong>⚙️ Para devs — arquitectura, convenciones y cómo agregar componentes</strong></summary>

<br>

### Stack

- **Framework:** React 19 + TypeScript 6
- **Build:** Vite 8
- **Estilos:** CSS Custom Properties puras — sin Tailwind, sin CSS Modules, sin styled-components
- **Figma integration:** MCP (Model Context Protocol) vía Claude Code

### Estructura del proyecto

```
src/
├── tokens/
│   ├── tokens.css       ← CSS custom properties (primitivos + semánticos + componentes)
│   ├── primitive.ts     ← Valores base en TypeScript (colores, escalas)
│   └── semantic.ts      ← Tokens semánticos en TypeScript
│
├── foundations/         ← (próximamente) Typography, Color, Spacing como componentes
│
├── components/
│   └── Button/
│       ├── Button.tsx        ← Componente React
│       ├── Button.css        ← Estilos con CSS vars
│       ├── Button.types.ts   ← Types de TypeScript
│       └── index.ts          ← Barrel export
│
├── styles/              ← (próximamente) estilos globales
├── index.css            ← Importa tokens.css, define body/root
└── App.tsx              ← Showcase temporal de componentes
```

### Convenciones de CSS

Clases BEM-like:
```css
.btn            /* bloque base */
.btn--primary   /* modificador de variante */
.btn--medium    /* modificador de tamaño */
.btn--loading   /* modificador de estado */
.btn__content   /* elemento interno */
.btn__icon      /* elemento interno */
.btn__label     /* elemento interno */
```

Los estilos de estado (hover/pressed) van en el CSS del componente con `:hover` y `:active`, nunca como clases JS.

### Variables CSS — convención de nombres

```
Primitivos:   --font-size-0, --space-008, --border-radius-full
Semánticos:   --background-primary, --content-disabled, --border-strong
Componente:   --btn-primary-bg, --btn-outlined-stocks-text
```

El índice de tamaño en primitivos es **ascendente** (`-0` = más pequeño, `-12` = más grande). Esto es inverso al naming de Figma donde `/0` es el valor mayor — hay que tenerlo en cuenta al mapear.

### API del componente Button

```tsx
import { Button } from './components/Button';

<Button
  label="Texto"                    // requerido
  variant="primary"                // primary | secondary | terciary | outlined | outlined-stocks | outlined-brand
  size="medium"                    // xsmall | small | medium | large
  loading={false}                  // boolean — muestra spinner, bloquea clicks
  disabled={false}                 // boolean
  leadingIcon={<svg />}            // ReactNode opcional
  trailingIcon={<svg />}           // ReactNode opcional
  onClick={handleClick}            // + todos los atributos nativos de <button>
/>
```

### Comandos

```bash
npm run dev      # dev server en http://localhost:5173
npm run build    # TypeScript check + build de producción
npm run lint     # ESLint
```

### Flujo para agregar un nuevo componente desde Figma

1. Obtener la URL del nodo en Figma (click derecho → Copy link)
2. Extraer `fileKey` y `nodeId` de la URL: `figma.com/design/:fileKey/...?node-id=146-261` → nodeId = `146:261`
3. Si el frame padre es muy grande, Figma MCP devuelve una lista de sub-nodos — hay que llamar `get_design_context` en los nodos hijos individualmente
4. Mapear los tokens Figma (`font-size/2`) a los CSS vars del proyecto (`--font-size-1`)
5. Agregar tokens de componente nuevos a `tokens.css` si corresponde
6. Crear `ComponentName/` con los 4 archivos estándar

### Gotchas

- **"Terciary"** — así está escrito en Figma (no "tertiary"). Se mantiene ese spelling en el código para consistencia
- **Primary button en light mode** — es blanco sobre blanco, parece invisible. Es intencional (dark-first system)
- Los tokens CSS de componente están al final de `tokens.css`, después de los semánticos, antes del media query de dark mode del OS
- El branch de despliegue es `gh-pages`

</details>
