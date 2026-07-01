import { motion } from "motion/react";

interface SplitLineProps {
  children: string;
  delay: number;
  className?: string;
}

export default function SplitLine({
  children,
  delay,
  className,
}: SplitLineProps) {
  return (
    <span className={`overflow-hidden inline-block ${className ?? ""}`}>
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
