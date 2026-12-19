export type SplitPart = string | { em: string };

export default function Split({ parts }: { parts: SplitPart[] }) {
  let d = 0;
  return (
    <>
      {parts.map((part, pi) => {
        const isEm = typeof part === 'object';
        const text = isEm ? part.em : part;
        const nodes = text.split(/(\s+)/).map((word, wi) =>
          /^\s*$/.test(word) ? (
            word
          ) : (
            <span className="w" key={`${pi}-${wi}`}>
              <i style={{ transitionDelay: `${(d++ * 0.07).toFixed(2)}s` }}>{word}</i>
            </span>
          )
        );
        return isEm ? (
          <em key={pi}>{nodes}</em>
        ) : (
          <span key={pi} style={{ display: 'contents' }}>
            {nodes}
          </span>
        );
      })}
    </>
  );
}
