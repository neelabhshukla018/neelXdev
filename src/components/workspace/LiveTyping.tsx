"use client";

import { useEffect, useRef, useState } from "react";
import { codeLines } from "@/data/code";

const KEYWORDS = [
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "return",
  "interface",
  "type",
  "function",
  "async",
  "await",
  "new",
  "if",
  "else",
  "for",
  "while",
  "try",
  "catch",
];

export default function LiveTyping() {
  const editorRef = useRef<HTMLDivElement>(null);

  const [displayedLines, setDisplayedLines] = useState<string[]>([""]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= codeLines.length) {
      const restart = setTimeout(() => {
        setDisplayedLines([""]);
        setLineIndex(0);
        setCharIndex(0);

        if (editorRef.current) {
          editorRef.current.scrollTop = 0;
        }
      }, 2000);

      return () => clearTimeout(restart);
    }

    const currentLine = codeLines[lineIndex];

    if (charIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const copy = [...prev];
          copy[lineIndex] = currentLine.slice(0, charIndex + 1);
          return copy;
        });

        setCharIndex((prev) => prev + 1);
      }, 18);

      return () => clearTimeout(timeout);
    }

    const next = setTimeout(() => {
      setDisplayedLines((prev) => [...prev, ""]);
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, 70);

    return () => clearTimeout(next);
  }, [charIndex, lineIndex]);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.scrollTop = editorRef.current.scrollHeight;
    }
  }, [displayedLines]);

  return (
    <div
      ref={editorRef}
      className="
        h-full
        overflow-auto

        pr-2
        sm:pr-4
        lg:pr-6
      "
    >
      {displayedLines.map((line, index) => (
        <CodeLine
          key={index}
          text={line}
          cursor={index === displayedLines.length - 1}
        />
      ))}
    </div>
  );
}

function CodeLine({
  text,
  cursor,
}: {
  text: string;
  cursor: boolean;
}) {
  const tokens =
    text.match(
      /('[^']*'|"[^"]*"|`[^`]*`|[A-Za-z_$][A-Za-z0-9_$]*|[0-9]+|[{}()[\];,.<>:=])/g
    ) || [];

  return (
    <div
      className="
        whitespace-pre

        text-[12px]
        leading-6

        sm:text-[13px]

        lg:text-[15px]
        lg:leading-8
      "
    >
      {tokens.map((token, index) => (
        <Token key={index} token={token} />
      ))}

      {cursor && (
        <span className="ml-[2px] animate-pulse text-[#D97757]">
          |
        </span>
      )}
    </div>
  );
}

function Token({ token }: { token: string }) {
  // keywords
  if (KEYWORDS.includes(token))
    return (
      <span className="font-semibold text-[#D97757]">
        {token}{" "}
      </span>
    );

  // strings
  if (
    token.startsWith("'") ||
    token.startsWith('"') ||
    token.startsWith("`")
  )
    return (
      <span className="text-[#8B5A42] dark:text-[#DEC3B0]">
        {token}{" "}
      </span>
    );

  // numbers
  if (/^\d+$/.test(token))
    return (
      <span className="text-[#A85B40] dark:text-[#E28C6F]">
        {token}{" "}
      </span>
    );

  // comments
  if (token.startsWith("//"))
    return (
      <span className="italic text-[#827D75] dark:text-[#8E887E]">
        {token}{" "}
      </span>
    );

  // hooks
  if (
    token.startsWith("use") &&
    token.length > 3
  )
    return (
      <span className="text-[#5C564F] dark:text-[#D5CEC2]">
        {token}{" "}
      </span>
    );

  // React / Components
  if (/^[A-Z]/.test(token))
    return (
      <span className="font-medium text-[#262624] dark:text-[#FAF9F6]">
        {token}{" "}
      </span>
    );

  // property names
  if (
    [
      "name",
      "role",
      "skills",
      "projects",
      "frameworks",
      "backend",
      "deployment",
      "location",
      "experience",
      "portfolio",
      "tools",
      "cloud",
      "databases",
      "developer",
    ].includes(token)
  )
    return (
      <span className="text-[#4A4640] dark:text-[#DDD7CC]">
        {token}{" "}
      </span>
    );

  // booleans
  if (
    token === "true" ||
    token === "false"
  )
    return (
      <span className="font-medium text-[#D97757]">
        {token}{" "}
      </span>
    );

  // brackets
  if (
    [
      "{",
      "}",
      "[",
      "]",
      "(",
      ")",
    ].includes(token)
  )
    return (
      <span className="text-[#827D75] dark:text-[#A39D94]">
        {token}
      </span>
    );

  // punctuation
  if (
    [
      ":",
      ";",
      ",",
      ".",
      "=",
      "<",
      ">",
      "/",
    ].includes(token)
  )
    return (
      <span className="text-[#827D75] dark:text-[#A39D94]">
        {token}
      </span>
    );

  return (
    <span className="text-[#262624] dark:text-[#FAF9F6]">
      {token}{" "}
    </span>
  );
}
