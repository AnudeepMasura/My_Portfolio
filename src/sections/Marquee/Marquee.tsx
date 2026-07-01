export default function Marquee() {
  const items = [
    "Next.js",
    "TypeScript",
    "React",
    "Python",
    "PyTorch",
    "PostgreSQL",
    "AWS",
    "GraphQL",
    "Rust",
    "Tailwind",
    "tRPC",
    "Vercel",
  ];
  const row = [...items, ...items];

  return (
    <div className="relative py-12 border-y border-border overflow-hidden">
      <div className="flex animate-marquee gap-12 whitespace-nowrap will-change-transform">
        {row.map((t, i) => (
          <span
            key={i}
            className="font-display text-3xl md:text-5xl text-muted-foreground/50"
          >
            {t} <span className="text-aurora">✦</span>
          </span>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
