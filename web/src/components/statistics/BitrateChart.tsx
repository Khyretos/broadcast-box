import { PointerEvent, useContext, useState } from "react";
import { BITRATE_WINDOW_MS, BitrateSample } from "../../providers/StatusProvider";
import { LocaleContext } from "../../providers/LocaleProvider";
import { bytesToMbps, formatDuration } from "../../utilities/format";

interface Props {
  samples: BitrateSample[];
  moving: boolean;
}

const HEIGHT = 64;

// Incoming bitrate over time. The newest sample is at the right edge.
export default function BitrateChart(props: Props) {
  const { samples } = props;
  const { locale } = useContext(LocaleContext)
  const [hoverPosition, setHoverPosition] = useState<number>();

  if (samples.length < 2) {
    return <p className="text-sm text-ink-2">{locale.statistics.collecting}</p>;
  }

  const newest = samples[samples.length - 1];
  const top = Math.max(...samples.map((sample) => sample.bytesPerSecond), 1);
  // Until there are ten minutes of data, what there is fills the width
  const span = Math.min(BITRATE_WINDOW_MS, newest.time - samples[0].time);
  const x = (sample: BitrateSample) => 100 - ((newest.time - sample.time) / span) * 100;
  const y = (sample: BitrateSample) => HEIGHT - (sample.bytesPerSecond / top) * (HEIGHT - 4);

  const hovered = hoverPosition === undefined ? undefined
    : samples.reduce((best, sample) => Math.abs(x(sample) - hoverPosition) < Math.abs(x(best) - hoverPosition) ? sample : best);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setHoverPosition(((event.clientX - box.left) / box.width) * 100);
  };

  return (
    <figure>
      <figcaption className="mb-1 flex justify-between gap-3 text-sm text-ink-2 tabular-nums">
        <span>{locale.statistics.incoming_chart}</span>
        <span className="text-ink">
          {bytesToMbps((hovered ?? newest).bytesPerSecond)} Mbps
          {hovered && hovered !== newest && `, ${formatDuration(newest.time - hovered.time)} ${locale.statistics.ago}`}
        </span>
      </figcaption>
      <div
        className="relative touch-pan-y"
        style={{ height: HEIGHT }}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHoverPosition(undefined)}
      >
        <svg
          viewBox={`0 0 100 ${HEIGHT}`}
          preserveAspectRatio="none"
          className="h-full w-full border-b border-line"
          aria-hidden="true"
        >
          <polyline
            points={samples.map((sample) => `${x(sample)},${y(sample)}`).join(" ")}
            fill="none"
            stroke="var(--s-meas)"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {!hovered && (
          <span
            className={`pointer-events-none absolute right-0 h-2 w-2 rounded-full bg-live ${props.moving ? "kk-pulse" : ""}`}
            style={{ top: y(newest) - 4 }}
          />
        )}
        {hovered && (
          <>
            <span className="pointer-events-none absolute inset-y-0 w-px bg-line-2" style={{ left: `${x(hovered)}%` }} />
            <span
              className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-data"
              style={{ left: `${x(hovered)}%`, top: y(hovered) }}
            />
          </>
        )}
      </div>
    </figure>
  );
}
