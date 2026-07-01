interface MonogramProps {
  large?: boolean;
}

export default function Monogram({ large }: MonogramProps) {
  return (
    <div
      className={`relative grid place-items-center rounded-2xl glass-strong ${
        large ? "size-16" : "size-9"
      }`}
    >
      <span
        className={`font-display italic text-aurora ${
          large ? "text-3xl" : "text-lg"
        }`}
      >
        am
      </span>
    </div>
  );
}
