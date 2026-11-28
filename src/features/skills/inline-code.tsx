interface InlineCodeProps {
  text: string;
}

/** Renders `backticked` spans of a plain string as code. */
export function InlineCode({ text }: InlineCodeProps) {
  return text
    .split(/`([^`]+)`/)
    .map((part, index) =>
      index % 2 === 1 ? <code key={index}>{part}</code> : part,
    );
}
