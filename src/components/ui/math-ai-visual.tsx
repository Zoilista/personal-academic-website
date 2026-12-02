
"use client";

import dynamic from "next/dynamic";

type MathAIVisualProps = {
  className?: string;
};

const MathAIScene = dynamic(
  () => import("@/components/ui/math-ai-scene"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full animate-pulse rounded-full bg-accent/5" />
    ),
  }
);

export default function MathAIVisual({
  className = "",
}: MathAIVisualProps) {
  return (
    <div
      className={className}
      aria-hidden="true"
    >
      <MathAIScene className="h-full w-full" />
    </div>
  );
}
