// src/components/skills/utils/syntaxHighlight.ts

/**
 * ==========================================================
 * SYNTAX HIGHLIGHT
 * ==========================================================
 * Utility helpers for warm editorial syntax highlighting.
 */

export type TokenType =
  | "keyword"
  | "string"
  | "number"
  | "comment"
  | "function"
  | "property"
  | "type"
  | "operator"
  | "punctuation"
  | "text";

export interface Token {
  value: string;
  type: TokenType;
}

/* ==========================================================
 * COLORS
 * ==========================================================
 */

export const TOKEN_COLORS: Record<
  TokenType,
  string
> = {
  keyword: "#D97757",

  string: "#8B5A42",

  number: "#A85B40",

  comment: "#827D75",

  function: "#262624",

  property: "#68635C",

  type: "#D97757",

  operator: "#827D75",

  punctuation: "#827D75",

  text: "#262624",
};

/* ==========================================================
 * KEYWORDS
 * ==========================================================
 */

const KEYWORDS = [
  "const",
  "let",
  "var",
  "function",
  "return",
  "export",
  "default",
  "import",
  "from",
  "class",
  "extends",
  "new",
  "if",
  "else",
  "switch",
  "case",
  "break",
  "continue",
  "for",
  "while",
  "do",
  "async",
  "await",
  "try",
  "catch",
  "finally",
  "throw",
  "interface",
  "type",
];

/* ==========================================================
 * TOKENIZE
 * ==========================================================
 */

export function tokenize(
  line: string
): Token[] {
  if (!line.trim()) {
    return [
      {
        value: "",
        type: "text",
      },
    ];
  }

  /* ---------------- COMMENTS ---------------- */

  if (line.trim().startsWith("//")) {
    return [
      {
        value: line,
        type: "comment",
      },
    ];
  }

  const parts = line.split(
    /(\s+|["'`(){}[\];,.:=<>+-/*])/g
  );

  return parts
    .filter((part) => part !== "")
    .map((part) => ({
      value: part,
      type: detectTokenType(part),
    }));
}

/* ==========================================================
 * DETECT TOKEN
 * ==========================================================
 */

export function detectTokenType(
  token: string
): TokenType {
  if (
    KEYWORDS.includes(token)
  ) {
    return "keyword";
  }

  if (
    /^["'].*["']$/.test(token)
  ) {
    return "string";
  }

  if (
    /^[0-9]+$/.test(token)
  ) {
    return "number";
  }

  if (
    /^[A-Z][A-Za-z0-9]*$/.test(
      token
    )
  ) {
    return "type";
  }

  if (
    /^[a-zA-Z_][a-zA-Z0-9_]*\($/.test(
      token
    )
  ) {
    return "function";
  }

  if (
    [
      "{",
      "}",
      "(",
      ")",
      "[",
      "]",
      ";",
      ",",
      ".",
    ].includes(token)
  ) {
    return "punctuation";
  }

  if (
    [
      "=",
      "==",
      "===",
      "+",
      "-",
      "*",
      "/",
      "=>",
      "<",
      ">",
      "<=",
      ">=",
      "&&",
      "||",
      "!",
    ].includes(token)
  ) {
    return "operator";
  }

  return "text";
}

/* ==========================================================
 * COLOR
 * ==========================================================
 */

export function getTokenColor(
  token: TokenType
): string {
  return (
    TOKEN_COLORS[token] ??
    TOKEN_COLORS.text
  );
}

/* ==========================================================
 * HIGHLIGHT LINE
 * ==========================================================
 */

export function highlightLine(
  line: string
): Token[] {
  return tokenize(line);
}

/* ==========================================================
 * DEFAULT EXPORT
 * ==========================================================
 */

export default highlightLine;
