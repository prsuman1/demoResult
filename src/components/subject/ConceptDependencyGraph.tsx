import type { DependencyNode } from "@/types";
import { cn } from "@/lib/utils";

type Props = {
  nodes: DependencyNode[];
};

export function ConceptDependencyGraph({ nodes }: Props) {
  const level10 = nodes.filter((n) => n.classLevel === 10);
  const level11 = nodes.filter((n) => n.classLevel === 11);

  // simple two-column layout
  const colWidth = 220;
  const rowHeight = 56;
  const padding = 16;
  const height =
    Math.max(level10.length, level11.length) * rowHeight + padding * 2;
  const width = colWidth * 2 + 80;

  const position = (
    list: DependencyNode[],
    col: 0 | 1,
  ): Record<string, { x: number; y: number }> => {
    const map: Record<string, { x: number; y: number }> = {};
    list.forEach((n, i) => {
      map[n.id] = {
        x: col === 0 ? padding : padding + colWidth + 80,
        y: padding + i * rowHeight + 16,
      };
    });
    return map;
  };

  const pos10 = position(level10, 0);
  const pos11 = position(level11, 1);
  const allPos = { ...pos10, ...pos11 };

  return (
    <section className="surface overflow-hidden">
      <div className="border-b border-black/[0.04] p-5 sm:p-6">
        <h2 className="text-base font-semibold tracking-tight">
          Concept dependency graph
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          How Class 10 mastery feeds into Class 11. Red dots are concepts that
          will limit her later if untouched.
        </p>
      </div>
      <div className="p-5 sm:p-6">
        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full"
            style={{ minWidth: 480 }}
          >
            <text
              x={padding}
              y={10}
              fontSize="9"
              className="fill-muted-foreground"
              style={{ textTransform: "uppercase", letterSpacing: "0.14em" }}
            >
              Class 10 — current
            </text>
            <text
              x={padding + colWidth + 80}
              y={10}
              fontSize="9"
              className="fill-muted-foreground"
              style={{ textTransform: "uppercase", letterSpacing: "0.14em" }}
            >
              Class 11 — dependent
            </text>

            {/* connectors */}
            {level10.map((n) =>
              n.feeds.map((targetId) => {
                const from = allPos[n.id];
                const to = allPos[targetId];
                if (!from || !to) return null;
                const stroke =
                  n.mastery >= 0.8
                    ? "rgba(16,185,129,0.55)"
                    : n.mastery >= 0.6
                      ? "rgba(100,116,139,0.45)"
                      : n.mastery >= 0.4
                        ? "rgba(245,158,11,0.55)"
                        : "rgba(239,68,68,0.6)";
                return (
                  <path
                    key={`${n.id}-${targetId}`}
                    d={`M ${from.x + colWidth} ${from.y} C ${
                      from.x + colWidth + 40
                    } ${from.y}, ${to.x - 40} ${to.y}, ${to.x} ${to.y}`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={n.mastery < 0.4 ? 1.6 : 1.2}
                    strokeDasharray={n.mastery < 0.4 ? "4 3" : ""}
                  />
                );
              }),
            )}

            {/* class 10 nodes */}
            {level10.map((n) => {
              const p = pos10[n.id];
              return (
                <Node
                  key={n.id}
                  x={p.x}
                  y={p.y}
                  width={colWidth}
                  label={n.label}
                  mastery={n.mastery}
                />
              );
            })}

            {/* class 11 nodes */}
            {level11.map((n) => {
              const p = pos11[n.id];
              return (
                <Node
                  key={n.id}
                  x={p.x}
                  y={p.y}
                  width={colWidth}
                  label={n.label}
                  mastery={null}
                />
              );
            })}
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
          <LegendDot color="bg-emerald-500" label="Mastered (≥80%)" />
          <LegendDot color="bg-slate-400" label="Proficient (60-79%)" />
          <LegendDot color="bg-amber-500" label="Developing (40-59%)" />
          <LegendDot color="bg-rose-500" label="Struggling (<40%)" />
        </div>
      </div>
    </section>
  );
}

function Node({
  x,
  y,
  width,
  label,
  mastery,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
  mastery: number | null;
}) {
  const fill =
    mastery == null
      ? "#FFFFFF"
      : mastery >= 0.8
        ? "#ECFDF5"
        : mastery >= 0.6
          ? "#F8FAFC"
          : mastery >= 0.4
            ? "#FFFBEB"
            : "#FEF2F2";
  const stroke =
    mastery == null
      ? "rgba(15,23,42,0.12)"
      : mastery >= 0.8
        ? "#10B981"
        : mastery >= 0.6
          ? "#94A3B8"
          : mastery >= 0.4
            ? "#F59E0B"
            : "#EF4444";
  const dotColor =
    mastery == null
      ? "rgba(15,23,42,0.2)"
      : mastery >= 0.8
        ? "#10B981"
        : mastery >= 0.6
          ? "#64748B"
          : mastery >= 0.4
            ? "#F59E0B"
            : "#EF4444";
  return (
    <g transform={`translate(${x},${y - 14})`}>
      <rect
        width={width}
        height={28}
        rx={8}
        ry={8}
        fill={fill}
        stroke={stroke}
        strokeWidth={1}
      />
      <circle cx={14} cy={14} r={4} fill={dotColor} />
      <text
        x={26}
        y={18}
        fontSize="11"
        className="fill-foreground"
        fontWeight={500}
      >
        {label}
      </text>
      {mastery != null ? (
        <text
          x={width - 8}
          y={18}
          fontSize="10"
          textAnchor="end"
          className="fill-muted-foreground font-mono"
        >
          {Math.round(mastery * 100)}%
        </text>
      ) : null}
    </g>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("h-2 w-2 rounded-full", color)} />
      {label}
    </span>
  );
}
