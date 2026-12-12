// src/components/skills/constants/colors.ts

/**
 * ==========================================================
 * EDITORIAL WORKSPACE COLOR SYSTEM
 * ==========================================================
 * Centralized Claude-inspired color palette used across Skills.
 */

export const COLORS = {
  /* ========================================================
   * BRAND
   * ====================================================== */
  brand: {
    primary: "#262624",
    secondary: "#827D75",
    accent: "#D97757",
  },

  /* ========================================================
   * WINDOW CONTROLS
   * ====================================================== */
  mac: {
    red: "#D97757",
    yellow: "#827D75",
    green: "#262624",
  },

  /* ========================================================
   * DARK THEME
   * ====================================================== */
  dark: {
    background: "#262624",
    secondaryBackground: "#2A2825",
    tertiaryBackground: "#33312E",

    activityBar: "#262624",
    sidebar: "#2A2825",
    explorer: "#2A2825",
    editor: "#1F1E1C",
    terminal: "#1F1E1C",
    statusBar: "#1C1B19",
    panel: "#262624",
    minimap: "#2A2825",

    border: "rgba(250, 249, 246, 0.12)",
    divider: "rgba(250, 249, 246, 0.12)",

    hover: "#33312E",
    selected: "#3D3A36",
    active: "#D97757",
    overlay: "rgba(250, 249, 246, 0.04)",
  },

  /* ========================================================
   * LIGHT THEME
   * ====================================================== */
  light: {
    background: "#FAF9F6",
    secondaryBackground: "#F0EAE0",
    tertiaryBackground: "#E5E0D8",

    activityBar: "#F0EAE0",
    sidebar: "#FAF9F6",
    explorer: "#FAF9F6",
    editor: "#FFFFFF",
    terminal: "#FFFFFF",
    statusBar: "#262624",
    panel: "#F0EAE0",
    minimap: "#F0EAE0",

    border: "#E5E0D8",
    divider: "#E5E0D8",

    hover: "#F0EAE0",
    selected: "#F0EAE0",
    active: "#D97757",
    overlay: "rgba(38, 38, 36, 0.03)",
  },

  /* ========================================================
   * TEXT
   * ====================================================== */
  text: {
    white: "#FAF9F6",
    black: "#262624",

    primaryDark: "#FAF9F6",
    secondaryDark: "#A39D94",
    mutedDark: "#827D75",

    primaryLight: "#262624",
    secondaryLight: "#68635C",
    mutedLight: "#827D75",

    success: "#5E6B52",
    warning: "#B87A4B",
    error: "#B44B3E",
    info: "#D97757",
  },

  /* ========================================================
   * FILE ICON COLORS
   * ====================================================== */
  file: {
    folder: "#827D75",
    file: "#827D75",

    ts: "#D97757",
    js: "#827D75",
    jsx: "#D97757",
    tsx: "#D97757",

    json: "#827D75",
    md: "#827D75",
    css: "#827D75",
    html: "#D97757",
  },

  /* ========================================================
   * SKILL CATEGORY COLORS
   * ====================================================== */
  skill: {
    frontend: "#D97757",
    backend: "#262624",
    database: "#827D75",
    deployment: "#68635C",
    api: "#D97757",
    ui: "#827D75",
    ai: "#D97757",
    tools: "#827D75",
  },

  /* ========================================================
   * GRAPH COLORS
   * ====================================================== */
  graph: {
    node: "#33312E",
    nodeHover: "#D97757",
    nodeSelected: "#D97757",

    edge: "#827D75",
    edgeActive: "#D97757",

    glow: "rgba(217, 119, 87, 0.22)",
  },

  /* ========================================================
   * TERMINAL
   * ====================================================== */
  terminal: {
    background: "#1F1E1C",

    prompt: "#D97757",
    command: "#FAF9F6",
    output: "#A39D94",
    error: "#D97757",
    success: "#A39D94",
    path: "#D97757",
  },

  /* ========================================================
   * SCROLLBAR
   * ====================================================== */
  scrollbar: {
    thumb: "#827D75",
    thumbHover: "#D97757",
    track: "transparent",
  },

  /* ========================================================
   * SHADOWS
   * ====================================================== */
  shadow: {
    sm: "0 2px 6px rgba(38, 38, 36, 0.08)",
    md: "0 6px 18px rgba(38, 38, 36, 0.10)",
    lg: "0 12px 32px rgba(38, 38, 36, 0.14)",

    glowBlue: "0 6px 20px rgba(217, 119, 87, 0.18)",
    glowGreen: "0 6px 18px rgba(38, 38, 36, 0.12)",
    glowRed: "0 6px 18px rgba(217, 119, 87, 0.18)",
  },
} as const;

/* ==========================================================
 * COMMON GRADIENTS
 * ========================================================== */

export const GRADIENTS = {
  editor:
    "linear-gradient(180deg, rgba(250,249,246,0.02), rgba(250,249,246,0))",

  sidebar:
    "linear-gradient(180deg, rgba(250,249,246,0.03), rgba(250,249,246,0.01))",

  accent:
    "linear-gradient(135deg, #D97757 0%, #B86043 100%)",

  success:
    "linear-gradient(135deg, #262624 0%, #827D75 100%)",

  danger:
    "linear-gradient(135deg, #D97757 0%, #B44B3E 100%)",
} as const;

/* ==========================================================
 * BORDER RADIUS
 * ========================================================== */

export const RADIUS = {
  xs: "4px",
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  full: "9999px",
} as const;
