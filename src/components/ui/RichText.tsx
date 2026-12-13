/** Exibe em negrito os **trechos** marcados com dois asteriscos no conteúdo. */
export function RichText({ text }: { text: string }) {
  return text.split('**').map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-bold">
        {part}
      </strong>
    ) : (
      part
    )
  );
}
