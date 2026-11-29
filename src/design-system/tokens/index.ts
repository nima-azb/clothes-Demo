/**
 * Portable design token reference matching CSS custom properties in globals.css.
 */
export const designTokens = {
  colors: {
    background: "var(--background)",
    foreground: "var(--foreground)",
    surface: "var(--surface)",
    surfaceMuted: "var(--surface-muted)",
    border: "var(--border)",
    mutedForeground: "var(--muted-foreground)",
    primary: "var(--primary)",
    primaryForeground: "var(--primary-foreground)",
    accent: "var(--accent)",
    accentForeground: "var(--accent-foreground)",
    sale: "var(--sale)",
    saleForeground: "var(--sale-foreground)",
    success: "var(--success)",
    warning: "var(--warning)",
    destructive: "var(--destructive)",
  },
  radii: {
    none: "0px",
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    full: "9999px",
  },
} as const;
