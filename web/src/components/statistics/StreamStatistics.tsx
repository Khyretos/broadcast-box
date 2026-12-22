import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { BitrateSample, StatusResult } from "../../providers/StatusProvider";
import { LocaleContext } from "../../providers/LocaleProvider";
import Button from "../shared/Button";
import BitrateChart from "./BitrateChart";
import { bytesToMbps, formatDuration } from "../../utilities/format";
import { incomingBytes, outgoingBytes, packetLoss } from "./totals";

interface Props {
  status: StatusResult;
  samples: BitrateSample[];
  nowMs: number;
  moving: boolean;
}

const Fact = (props: { label: string, children: React.ReactNode }) => (
  <div>
    <dt className="text-sm text-ink-2">{props.label}</dt>
    <dd className="text-lg font-semibold tabular-nums">{props.children}</dd>
  </div>
);

const Table = (props: { title: string, count: number, empty: string, headers: string[], children: React.ReactNode }) => (
  <section>
    <h3 className="mb-1 font-semibold">
      {props.title}
      {props.count > 0 && <span className="ms-2 font-normal text-ink-2">{props.count}</span>}
    </h3>
    {props.count === 0
      ? <p className="text-sm text-ink-2">{props.empty}</p>
      : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm tabular-nums">
            <thead className="text-start text-ink-2">
              <tr>
                {props.headers.map((header, index) => (
                  <th key={header} className={`py-1.5 font-medium whitespace-nowrap ${index === 0 ? "text-start" : "ps-4 text-end"}`}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>{props.children}</tbody>
          </table>
        </div>
      )}
  </section>
);

const Row = (props: { cells: React.ReactNode[] }) => (
  <tr className="border-t border-line">
    {props.cells.map((cell, index) => (
      <td key={index} className={`py-1.5 whitespace-nowrap ${index === 0 ? "text-start" : "ps-4 text-end"}`}>{cell}</td>
    ))}
  </tr>
);

export default function StreamStatistics(props: Props) {
  const { status, nowMs } = props;
  const { locale } = useContext(LocaleContext)
  const navigate = useNavigate();

  const loss = packetLoss(status);
  const lastKeyframe = Math.max(...status.videoTracks.map((track) => new Date(track.lastKeyframe).getTime()).filter((time) => time > 0));
  const tracks = [
    ...status.videoTracks.map((track) => ({ ...track, kind: locale.statistics.video })),
    ...status.audioTracks.map((track) => ({ ...track, kind: locale.statistics.audio, bitrate: undefined })),
  ];

  return (
    <article className={`flex flex-col gap-5 rounded-xl border border-line bg-surface p-4 sm:p-5 ${props.moving ? "kk-run" : ""}`}>
      <header className="flex items-center gap-3">
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full bg-live ${props.moving ? "kk-pulse" : ""}`} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-bold">{status.streamKey}</h2>
          {status.motd && <p className="truncate text-sm text-ink-2">{status.motd}</p>}
        </div>
        <Button
          title={locale.statistics.button_watch_stream}
          color="Accept"
          onClick={() => navigate(`/${status.streamKey}`)}
        />
      </header>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
        <Fact label={locale.statistics.uptime}>{formatDuration(nowMs - new Date(status.streamStart).getTime())}</Fact>
        <Fact label={locale.statistics.incoming}>{bytesToMbps(incomingBytes(status))} Mbps</Fact>
        <Fact label={locale.statistics.outgoing}>{bytesToMbps(outgoingBytes(status))} Mbps</Fact>
        <Fact label={locale.statistics.viewers}>{status.sessions.length}</Fact>
        <Fact label={locale.statistics.loss}>
          <span className="flex items-center gap-2">
            {loss.toFixed(loss > 0 && loss < 0.1 ? 3 : 1)}%
            {loss > 0 && <span className={`h-2.5 w-2.5 rounded-full ${loss < 1 ? "bg-wait" : "bg-fail"}`} />}
          </span>
        </Fact>
        <Fact label={locale.statistics.last_key_frame}>
          {Number.isFinite(lastKeyframe) ? `${formatDuration(nowMs - lastKeyframe)} ${locale.statistics.ago}` : "-"}
        </Fact>
      </dl>

      {status.videoTracks.length > 0 && <BitrateChart samples={props.samples} moving={props.moving} />}

      <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2">
        <Table
          title={locale.statistics.tracks}
          count={tracks.length}
          empty={locale.statistics.no_tracks}
          headers={[locale.statistics.track, locale.statistics.bitrate, locale.statistics.packets_received, locale.statistics.packets_dropped]}
        >
          {tracks.map((track, index) => (
            <Row
              key={index}
              cells={[
                track.rid.toLowerCase() === track.kind.toLowerCase() ? track.kind : `${track.kind} ${track.rid}`,
                track.bitrate === undefined ? "-" : `${bytesToMbps(track.bitrate)} Mbps`,
                track.packetsReceived.toLocaleString(),
                track.packetsDropped.toLocaleString(),
              ]}
            />
          ))}
        </Table>

        <Table
          title={locale.statistics.viewers}
          count={status.sessions.length}
          empty={locale.statistics.no_sessions}
          headers={[locale.statistics.viewer, locale.statistics.layer, locale.statistics.bitrate, locale.statistics.packets_written]}
        >
          {[...status.sessions].sort((a, b) => a.id.localeCompare(b.id)).map((session) => (
            <Row
              key={session.id}
              cells={[
                <span key="id" className="font-mono" title={session.id}>{session.id.slice(0, 8)}</span>,
                session.videoLayerCurrent || "-",
                `${bytesToMbps(session.videoBitrate)} Mbps`,
                (session.videoPacketsWritten + session.audioPacketsWritten).toLocaleString(),
              ]}
            />
          ))}
        </Table>
      </div>
    </article>
  );
}
