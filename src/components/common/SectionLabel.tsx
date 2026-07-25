interface SectionLabelProps {
  index: string;
  label: string;
}

export default function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">
      <span className="text-aurora">{index}</span>
      <span className="h-px w-12 bg-border" />
      <span>{label}</span>
    </div>
  );
}
