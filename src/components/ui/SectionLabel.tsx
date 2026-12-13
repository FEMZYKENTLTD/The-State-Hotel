type SectionLabelProps = {
  number: string;
  label?: string;
};

export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="eyebrow" aria-hidden="true">
      <span className="num">{number}</span>
      {label ? <span>{label}</span> : null}
    </div>
  );
}
