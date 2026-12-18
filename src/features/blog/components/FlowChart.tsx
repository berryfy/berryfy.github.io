import ImageCaption from "@/features/blog/components/ImageCaption";

type ChartProps = {
  axes: [string, string];
  caption: string;
} & (
  | { kind: "channel"; labels: [string, string, string] }
  | { kind: "curves"; labels: [string, string] }
  | { kind: "stages"; labels: [string, string, string, string, string] }
);

const stages = [221, 182, 133, 76, 187];

const FlowChart = ({ kind, axes, labels, caption }: ChartProps) => (
  <figure className="mt-8">
    <div className="rounded-lg bg-card p-3 text-small font-semibold text-card-foreground shadow-raised sm:p-6">
      {kind === "curves" && (
        <div className="mb-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {labels.map((label, index) => (
            <span key={label} className="inline-flex items-center gap-2">
              <span
                className={
                  index
                    ? "w-7 border-t-4 border-link"
                    : "w-7 border-t-2 border-dashed border-muted-foreground"
                }
              />
              {label}
            </span>
          ))}
        </div>
      )}
      <div className="text-muted-foreground">↑ {axes[1]}</div>
      <svg
        viewBox="0 0 560 286"
        className="block w-full"
        role="img"
        aria-label={[...axes, ...labels].join(", ")}
      >
        <g className="stroke-border" strokeWidth="1.5">
          {[20, 80, 140, 200, 260].map((y) => (
            <path key={y} d={`M20 ${y}H540`} />
          ))}
          {[20, 124, 228, 332, 436, 540].map((x) => (
            <path key={x} d={`M${x} 20V260`} />
          ))}
        </g>
        {kind === "channel" && (
          <>
            <path className="fill-destructive/10" d="M20 20H428L20 208Z" />
            <path className="fill-warning/15" d="M132 260H540V72Z" />
            <path
              className="fill-link/20"
              d="M20 208L428 20H540V72L132 260H20Z"
            />
            <path
              className="stroke-link"
              strokeWidth="3"
              d="M20 208L428 20M132 260L540 72"
            />
            <g className="fill-current" fontSize="24" textAnchor="middle">
              <text x="139" y="80">
                {labels[0]}
              </text>
              <text
                x="280"
                y="148"
                transform="rotate(-24.8 280 140)"
                className="fill-link font-bold"
              >
                {labels[1]}
              </text>
              <text x="420" y="225">
                {labels[2]}
              </text>
            </g>
          </>
        )}
        {kind === "curves" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              className="stroke-muted-foreground"
              strokeDasharray="10 10"
              strokeWidth="4"
              d="M28 240L532 34"
            />
            <path
              className="stroke-link"
              strokeWidth="7"
              d="M28 240L136 158L172 216L280 105L316 166L424 58L460 112L532 34"
            />
            {[
              [172, 216],
              [316, 166],
              [460, 112],
            ].map(([cx, cy]) => (
              <circle
                key={cx}
                cx={cx}
                cy={cy}
                r="9"
                className="fill-card stroke-link"
                strokeWidth="5"
              />
            ))}
          </g>
        )}
        {kind === "stages" && (
          <>
            <polyline
              points={stages
                .map((y, i) => [72 + i * 104, y].join(","))
                .join(" ")}
              fill="none"
              strokeWidth="6"
              className="stroke-link"
            />
            {stages.map((y, i) => (
              <g key={y} transform={`translate(${72 + i * 104} ${y})`}>
                <circle r="21" className="fill-primary" />
                <text
                  textAnchor="middle"
                  y="8"
                  fontSize="24"
                  className="fill-primary-foreground"
                >
                  {i + 1}
                </text>
              </g>
            ))}
          </>
        )}
        <path
          d="M20 12V260H548"
          className="stroke-muted-foreground"
          strokeWidth="2"
          fill="none"
        />
      </svg>
      <div className="text-right text-muted-foreground">{axes[0]} →</div>
      {kind === "stages" && (
        <ol className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1">
          {labels.map((label, i) => (
            <li key={label}>
              <span className="text-link">{i + 1}.</span> {label}
            </li>
          ))}
        </ol>
      )}
    </div>
    <ImageCaption>{caption}</ImageCaption>
  </figure>
);
export default FlowChart;
