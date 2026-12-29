import type { ProjectNode } from "@/lib/portfolio-data";

type ProjectArchitectureProps = {
  idPrefix: string;
  nodes: ProjectNode[];
  label: string;
  note?: string;
  compact?: boolean;
};

export default function ProjectArchitecture({
  idPrefix,
  nodes,
  label,
  note,
  compact = false,
}: ProjectArchitectureProps) {
  const viewWidth = 720;
  const padding = 90;
  const spacing =
    nodes.length > 1 ? (viewWidth - padding * 2) / (nodes.length - 1) : 0;
  const nodeX = (index: number) =>
    nodes.length > 1 ? padding + spacing * index : viewWidth / 2;
  const gradientId = `${idPrefix}-architecture-link`;

  return (
    <figure className={`architecture-panel ${compact ? "architecture-compact" : ""}`}>
      <figcaption className="flex items-center justify-between gap-4">
        <span className="section-kicker">{label}</span>
        <span className="font-mono text-[10px] text-[#71858b]">
          {nodes.length.toString().padStart(2, "0")} NODES
        </span>
      </figcaption>
      <svg
        className="architecture-svg"
        viewBox={`0 0 ${viewWidth} 220`}
        role="img"
        aria-label={`${label}: ${nodes.map((node) => node.label).join(", ")}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1">
            <stop stopColor="#22d3ee" stopOpacity=".25" />
            <stop offset=".5" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity=".35" />
          </linearGradient>
        </defs>
        {nodes.slice(0, -1).map((node, index) => {
          const x1 = nodeX(index);
          const x2 = nodeX(index + 1);
          return (
            <line
              key={`${node.id}-to-${nodes[index + 1].id}`}
              className="architecture-edge"
              x1={x1 + 48}
              y1="104"
              x2={x2 - 48}
              y2="104"
              stroke={`url(#${gradientId})`}
              strokeWidth="2"
            />
          );
        })}
        {nodes.map((node, index) => {
          const x = nodeX(index);
          return (
            <g key={node.id} className="architecture-node">
              <rect
                x={x - 76}
                y="54"
                width="152"
                height="100"
                rx="8"
                fill="#101720"
                stroke="#22d3ee"
                strokeOpacity=".38"
              />
              <circle cx={x - 56} cy="76" r="3" fill="#22d3ee" />
              <text
                x={x - 44}
                y="80"
                fill="#8ca1a8"
                fontSize="9"
                fontFamily="monospace"
                letterSpacing="1"
              >
                NODE {String(index + 1).padStart(2, "0")}
              </text>
              <text
                x={x}
                y="111"
                fill="#f4f7fb"
                fontSize={node.label.length > 18 ? "10" : "12"}
                fontWeight="600"
                textAnchor="middle"
              >
                {node.label}
              </text>
              <text
                x={x}
                y="132"
                fill="#8b9ba1"
                fontSize="9"
                textAnchor="middle"
              >
                {node.detail}
              </text>
            </g>
          );
        })}
      </svg>
      {note && <p className="mt-2 max-w-3xl text-xs leading-5 text-[#809197]">{note}</p>}
    </figure>
  );
}
