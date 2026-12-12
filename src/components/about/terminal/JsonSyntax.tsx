"use client";

interface JsonSyntaxProps {
  content: string;
}

const JsonSyntax = ({ content }: JsonSyntaxProps) => {
  const renderLine = (line: string, index: number) => {
    return (
      <div key={index} className="whitespace-pre-wrap break-words">
        {line.split(/(".*?"|\b\d+\b|true|false|null)/g).map((part, i) => {
          // JSON Keys
          if (/^".*":$/.test(part.trim())) {
            return (
              <span key={i} className="font-medium text-[#D97757]">
                {part}
              </span>
            );
          }

          // JSON Strings
          if (/^".*"$/.test(part.trim())) {
            return (
              <span key={i} className="text-[#6E4736] dark:text-[#DEC3B0]">
                {part}
              </span>
            );
          }

          // Numbers
          if (/^\d+$/.test(part.trim())) {
            return (
              <span key={i} className="text-[#A85B40] dark:text-[#E28C6F]">
                {part}
              </span>
            );
          }

          // Boolean
          if (/^(true|false)$/.test(part.trim())) {
            return (
              <span key={i} className="font-semibold text-[#262624] dark:text-[#FAF9F6]">
                {part}
              </span>
            );
          }

          // Null
          if (/^null$/.test(part.trim())) {
            return (
              <span key={i} className="text-[#827D75] dark:text-[#A39D94]">
                {part}
              </span>
            );
          }

          return (
            <span key={i} className="text-[#262624] dark:text-[#FAF9F6]">
              {part}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <pre className="overflow-x-auto font-mono text-[15px] leading-7">
      {content.split("\n").map(renderLine)}
    </pre>
  );
};

export default JsonSyntax;
