interface FieldProps {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
}

export default function Field({
  label,
  name,
  type = "text",
  textarea,
}: FieldProps) {
  const Comp: any = textarea ? "textarea" : "input";
  return (
    <label className="block">
      <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      <Comp
        name={name}
        type={type}
        rows={textarea ? 5 : undefined}
        required
        className="mt-2 w-full rounded-2xl border border-border bg-background/40 px-4 py-3 text-foreground outline-none transition focus:border-border-strong focus:ring-2 focus:ring-ring/40 placeholder:text-muted-foreground/50"
      />
    </label>
  );
}
