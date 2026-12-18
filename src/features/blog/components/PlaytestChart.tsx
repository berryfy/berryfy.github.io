import ImageCaption from "@/features/blog/components/ImageCaption";

type PlaytestChartProps = {
  caption: string;
} & (
  | { kind: "funnel"; labels: [string, string, string, string] }
  | { kind: "retention" | "sample"; label: string }
);

// Illustrative counts from one cohort, not production telemetry.
const reached = [100, 91, 86, 48];

const PlaytestChart = (props: PlaytestChartProps) => {
  const sample = props.kind === "sample";
  const total = sample ? 20 : 100;
  const count = sample ? 2 : 40;

  return (
    <figure className="mt-8">
      <div className="rounded-lg bg-card p-5 text-small font-semibold text-card-foreground tabular-nums shadow-raised sm:p-6">
        {props.kind === "funnel" ? (
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-4">
            {props.labels.map((label, i) => (
              <div key={label} className="contents">
                <span>{label}</span>
                <div className="rounded-full bg-border" aria-hidden="true">
                  <div
                    className="h-4 rounded-full bg-link"
                    style={{ width: reached[i] + "%" }}
                  />
                </div>
                <span className="text-right">{reached[i]}%</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-evenly gap-4">
            <div
              className="grid w-1/2 max-w-60 grid-cols-10 gap-1"
              aria-hidden="true"
            >
              {Array.from({ length: total }, (_, i) => (
                <span
                  key={i}
                  className={
                    i < count
                      ? "aspect-square rounded-full bg-link"
                      : "aspect-square rounded-full bg-border"
                  }
                />
              ))}
            </div>
            <div className="min-w-0 flex-1 text-center">
              <div>{props.label}</div>
              <div className="my-1 text-title-lg text-link">
                {(100 * count) / total}%
              </div>
              <div>
                {count} / {total}
              </div>
            </div>
          </div>
        )}
      </div>
      <ImageCaption>{props.caption}</ImageCaption>
    </figure>
  );
};

export default PlaytestChart;
