import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { StatusContext } from "../../providers/StatusProvider";
import { LocaleContext } from '../../providers/LocaleProvider';
import SearchInput from "../shared/SearchInput";
import { bytesToMbps, matchesSearch } from "../../utilities/format";

interface AvailableStreamsProps {
  showHeader?: boolean;
  onClickOverride?: (streamKey: string) => void;
}

const AvailableStreams = (props: AvailableStreamsProps) => {
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext)
  const [search, setSearch] = useState("")

  const { activeStreamsStatus, movingStreams, isStatusDisabled, refreshStatus, subscribe, unsubscribe } = useContext(StatusContext)

  useEffect(() => {
    subscribe()
    refreshStatus()

    return () => unsubscribe()
  }, [refreshStatus, subscribe, unsubscribe]);

  const streams = activeStreamsStatus
    ?.filter((status) => status.videoTracks.length > 0)
    .sort((a, b) => a.streamKey.localeCompare(b.streamKey))
  const visibleStreams = streams?.filter((status) => matchesSearch(search, status.streamKey, status.motd))

  const onStreamClick = (streamKey: string) => {
    if (props.onClickOverride !== undefined) {
      props.onClickOverride(streamKey)
    } else {
      navigate(`/${streamKey}`);
    }
  }

  const message = isStatusDisabled ? locale.available_streams.status_disabled
    : streams === undefined ? locale.available_streams.loading
      : streams.length === 0 ? locale.available_streams.no_streams_message
        : visibleStreams?.length === 0 ? locale.available_streams.no_match
          : undefined;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        {props.showHeader !== false && (
          <h1 className="text-xl font-bold">
            {locale.available_streams.title}
            {!!streams?.length && <span className="ms-2 font-normal text-ink-2">{streams.length}</span>}
          </h1>
        )}
        {(streams?.length ?? 0) > 1 && (
          <SearchInput
            label={locale.available_streams.search}
            value={search}
            setValue={setSearch}
            classNames="ms-auto w-full sm:w-64"
          />
        )}
      </div>

      {message && <p className="rounded-xl border border-dashed border-line-2 px-4 py-8 text-center text-ink-2">{message}</p>}

      <ul className={`flex flex-col gap-3 ${props.showHeader === false ? "max-h-72 overflow-y-auto" : ""}`}>
        {visibleStreams?.map((status) => (
          <li key={status.streamKey}>
            <button
              type="button"
              onClick={() => onStreamClick(status.streamKey)}
              className={`flex w-full items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-start hover:border-mark hover:bg-hover ${movingStreams.has(status.streamKey) ? "kk-run" : ""}`}
            >
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full bg-live ${movingStreams.has(status.streamKey) ? "kk-pulse" : ""}`} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{status.streamKey}</span>
                {status.motd && <span className="block truncate text-sm text-ink-2">{status.motd}</span>}
              </span>
              <span className="shrink-0 text-end text-sm text-ink-2 tabular-nums">
                <span className="block">{status.sessions.length} {locale.available_streams.viewers}</span>
                <span className="block">{bytesToMbps(status.videoTracks.reduce((sum, track) => sum + track.bitrate, 0))} Mbps</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AvailableStreams
