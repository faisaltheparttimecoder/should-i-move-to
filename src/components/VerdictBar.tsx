import { motion } from "framer-motion";

interface VerdictBarProps {
  parts: string[];
  fromName: string;
  toName: string;
  monthlySavingCents: number;
}

function VerdictBar({
  parts,
  fromName,
  toName,
  monthlySavingCents,
}: VerdictBarProps) {
  if (parts.length === 0) return null;

  const isSaving = monthlySavingCents > 0;

  return (
    <motion.div
      className="sticky top-0 z-50 backdrop-blur-xl bg-bg/80 border-b border-surface/30"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="text-[10px] font-body text-text-muted uppercase tracking-widest">
            {fromName} → {toName}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            {parts.map((part, i) => (
              <span
                key={i}
                className={`text-sm font-display font-medium ${
                  part.includes("+") || part.includes("better")
                    ? "text-accent"
                    : part.includes("−") || part.includes("worse")
                      ? "text-negative"
                      : "text-text"
                }`}
              >
                {part}
                {i < parts.length - 1 && (
                  <span className="text-surface-light ml-2">·</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`text-right px-4 py-2 rounded-xl ${isSaving ? "bg-accent-glow" : monthlySavingCents < 0 ? "bg-negative-glow" : "bg-surface/30"}`}
        >
          <span
            className={`text-lg font-display font-bold ${isSaving ? "text-accent" : monthlySavingCents < 0 ? "text-negative" : "text-text-muted"}`}
          >
            {isSaving ? "+" : monthlySavingCents < 0 ? "−" : ""}€
            {Math.abs(Math.round(monthlySavingCents / 100)).toLocaleString(
              "en-IE",
            )}
          </span>
          <span className="text-[10px] text-text-muted block">/month net</span>
        </div>
      </div>
    </motion.div>
  );
}

export default VerdictBar;
