export interface Credit {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export function ImageCredit({ credit }: { credit: Credit }) {
  const link = "underline underline-offset-2";
  return (
    <p className="text-xs text-muted-foreground">
      Photo by <a className={link} href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">{credit.author}</a>,{" "}
      <a className={link} href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>
    </p>
  );
}
