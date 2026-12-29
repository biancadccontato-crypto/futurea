interface HighlightHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function HighlightHeading({
  text,
  as: Tag = 'h2',
  className = '',
}: HighlightHeadingProps) {
  const parts = text.split(/(\*[^*]+\*)/g);

  return (
    <Tag className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          const word = part.slice(1, -1);
          return (
            <em key={index} className="highlight-word">
              {word}
            </em>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </Tag>
  );
}
