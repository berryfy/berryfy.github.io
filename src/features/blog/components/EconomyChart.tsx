import ImageCaption from "@/features/blog/components/ImageCaption";

interface EconomyChartProps {
  kind: "unlock" | "balance";
  caption: string;
  labels: string[];
}

const balances = [300, 150, 550, 500];
const perStage = 50;
const stages = 10;

const EconomyChart = ({ kind, caption, labels }: EconomyChartProps) => (
  <figure className="mt-8">
    <div className="rounded-lg bg-card p-4 text-small font-semibold text-card-foreground tabular-nums shadow-raised sm:p-6">
      {kind === "unlock" ? (
        <>
          <div className="grid grid-cols-10 gap-1" aria-hidden="true">
            {Array.from({ length: stages }, (_, i) => (
              <span
                key={i}
                className="flex aspect-square items-center justify-center rounded-full bg-warning/25 text-card-foreground"
              >
                {perStage}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-start justify-center gap-2 text-center">
            {[perStage, stages, perStage * stages].map((value, i) => (
              <div key={value} className="flex min-w-0 flex-1 items-start">
                {i > 0 && (
                  <span className="text-title-lg text-muted-foreground">
                    {i === 1 ? "×" : "="}
                  </span>
                )}
                <div className="flex-1">
                  <div className="text-title-lg text-link">{value}</div>
                  {labels[i]}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-4 text-center">
          {balances.map((value, i) => (
            <div key={value}>
              <div className="flex h-44 flex-col items-center justify-end gap-1 border-b border-border">
                <span>{value}</span>
                <span
                  className="w-1/2 rounded-t-md bg-link"
                  style={{ height: value / 7 + "%" }}
                />
              </div>
              <div className="mt-2 text-muted-foreground">{labels[i]}</div>
            </div>
          ))}
        </div>
      )}
    </div>
    <ImageCaption>{caption}</ImageCaption>
  </figure>
);

export default EconomyChart;
