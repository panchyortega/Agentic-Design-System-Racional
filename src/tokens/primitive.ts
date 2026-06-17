// =============================================================================
// Racional Design System — Primitive Tokens
// Source: Figma
// Font: Google Sans Flex
// =============================================================================

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const colorYellow = {
  50:  '#FFFBEB',
  100: '#FDF1C8',
  200: '#FAE38D',
  300: '#F8CF51',
  400: '#F6BC2F',
  500: '#EF9A11',
  600: '#D4750B',
  700: '#B0520D',
  800: '#8F3F11',
  900: '#753512',
  950: '#431905',
} as const;

export const colorScandal = {
  50:  '#F0FDFA',
  100: '#D1FCF2',
  200: '#98F7E3',
  300: '#5CECD2',
  400: '#2BD6BE',
  500: '#12BAA5',
  600: '#0B9686',
  700: '#0E776D',
  800: '#105F58',
  900: '#124F4A',
  950: '#03302E',
} as const;

export const colorViolet = {
  50:  '#F4F2FF',
  100: '#EBE7FF',
  200: '#D8D2FF',
  300: '#BDAEFF',
  400: '#9C80FF',
  500: '#7E4DFF',
  600: '#691FFF',
  700: '#6116EB',
  800: '#5112C5',
  900: '#4311A1',
  950: '#27076E',
} as const;

export const colorMagenta = {
  50:  '#FFF4FF',
  100: '#FFE7FF',
  200: '#FFCEFE',
  300: '#FF91F8',
  400: '#FE74F4',
  500: '#F540E6',
  600: '#D920C6',
  700: '#B417A1',
  800: '#931581',
  900: '#781768',
  950: '#510145',
} as const;

export const colorGreen = {
  50:  '#EBFEF4',
  100: '#D0FBE3',
  200: '#A4F6CC',
  300: '#6AEBB1',
  400: '#2FD891',
  500: '#0ABF79',
  600: '#00A86B',
  700: '#007C52',
  800: '#036242',
  900: '#045038',
  950: '#012D21',
} as const;

export const colorRed = {
  50:  '#FEF2F2',
  100: '#FEE2E2',
  200: '#FECACA',
  300: '#FCA5A5',
  400: '#F87171',
  500: '#EF4444',
  600: '#D32222',
  700: '#B91C1C',
  800: '#991B1B',
  900: '#7F1D1D',
  950: '#450A0A',
} as const;

export const colorGray = {
  white: '#FFFFFF',
  50:    '#F4F6F7',
  100:   '#E2E7EB',
  200:   '#C9D2D8',
  300:   '#A3B2BD',
  400:   '#768B9A',
  500:   '#5A6E80',
  600:   '#4E5D6C',
  700:   '#434E5B',
  800:   '#3C444E',
  900:   '#363C43',
  950:   '#181A1C',
  black: '#000000',
} as const;

// ---------------------------------------------------------------------------
// Spacing
// Convention: number in token name = px value (confirmed)
// ---------------------------------------------------------------------------

export const space = {
  'space-000': '0rem',
  'space-004': '0.25rem',
  'space-008': '0.5rem',
  'space-012': '0.75rem',
  'space-016': '1rem',
  'space-024': '1.5rem',
  'space-032': '2rem',
  'space-040': '2.5rem',
  'space-048': '3rem',
  'space-056': '3.5rem',
  'space-064': '4rem',
  'space-072': '4.5rem',
  'space-080': '5rem',
  'space-088': '5.5rem',
  'space-096': '6rem',
  'space-104': '6.5rem',
  'space-112': '7rem',
  'space-120': '7.5rem',
  'space-128': '8rem',
} as const;

// ---------------------------------------------------------------------------
// Typography
// Font family: Google Sans Flex
// ---------------------------------------------------------------------------

export const fontFamily = {
  base: '"Google Sans Flex", sans-serif',
} as const;

export const fontSize = {
  0:  '0.75rem',
  1:  '0.875rem',
  2:  '1rem',
  3:  '1.125rem',
  4:  '1.25rem',
  5:  '1.5rem',
  6:  '1.75rem',
  7:  '2rem',
  8:  '2.25rem',
  9:  '2.5rem',
  10: '2.75rem',
  11: '3.25rem',
  12: '6rem',
} as const;

export const fontWeight = {
  regular: 400,
  medium:  500,
  bold:    700,
} as const;

export const lineHeight = {
  0:  '1rem',
  1:  '1.25rem',
  2:  '1.5rem',
  3:  '1.75rem',
  4:  '2rem',
  5:  '2.25rem',
  6:  '2.5rem',
  7:  '2.75rem',
  8:  '3.25rem',
  9:  '4rem',
  10: '7rem',
} as const;

// ---------------------------------------------------------------------------
// Border Radius
// ---------------------------------------------------------------------------

export const borderRadius = {
  'border-radius-0':    '0rem',
  'border-radius-008':  '0.5rem',
  'border-radius-012':  '0.75rem',
  'border-radius-016':  '1rem',
  'border-radius-024':  '1.5rem',
  'border-radius-32':   '2rem',
  'border-radius-full': '9999px',
} as const;
