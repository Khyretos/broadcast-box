import { useContext, useEffect, useState } from "react";
import { StatusContext, StatusResult } from "../../providers/StatusProvider";
import { HeaderContext } from "../../providers/HeaderProvider";
import { LocaleContext } from "../../providers/LocaleProvider";
import SearchInput from "../shared/SearchInput";
import StreamStatistics from "./StreamStatistics";
import { bytesToMbps, matchesSearch } from "../../utilities/format";
import { incomingBytes, outgoingBytes, packetLoss } from "./totals";

type Filter = "all" | "watched" | "loss";

const filters: Record<Filter, (status: StatusResult) => boolean> = {
  all: () => true,
  watched: (status) => status.sessions.length > 0,
  loss: (status) => packetLoss(status) > 0,
};

const Statistics = () => {
  const { activeStreamsStatus, bitrateHistory, movingStreams, isStatusDisabled, refreshStatus, subscribe, unsubscribe } = useContext(StatusContext);
  const { locale } = useContext(LocaleContext)
  const { setTitle } = useContext(HeaderContext)
  const [nowMs, setNowMs] = useState<number>(() => Date.now())
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  useEffect(() => setTitle(""), [setTitle])

  useEffect(() => {
    subscribe()
    refreshStatus();

    return () => unsubscribe();
  }, [refreshStatus, subscribe, unsubscribe]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNowMs(Date.now())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const streams = [...(activeStreamsStatus ?? [])].sort((a, b) => a.streamKey.localeCompare(b.streamKey))
  const found = streams.filter((status) => matchesSearch(search, status.streamKey, status.motd))
  const visible = found.filter(filters[filter])
  const sum = (count: (status: StatusResult) => number) => streams.reduce((total, status) => total + count(status), 0)

  const message = isStatusDisabled ? locale.available_streams.status_disabled
    : activeStreamsStatus === undefined ? locale.available_streams.loading
      : streams.length === 0 ? locale.statistics.no_statistics_available
        : visible.length === 0 ? locale.statistics.no_match
          : undefined;

  const filterNames: Record<Filter, string> = {
    all: locale.statistics.filter_all,
    watched: locale.statistics.filter_watched,
    loss: locale.statistics.filter_loss,
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <h1 className="text-xl font-bold">{locale.statistics.title}</h1>
        {streams.length > 0 && (
          <p className="text-ink-2 tabular-nums">
            <b className="text-ink">{streams.length}</b> {locale.statistics.live.toLowerCase()}
            {" · "}<b className="text-ink">{sum((status) => status.sessions.length)}</b> {locale.statistics.viewers.toLowerCase()}
            {" · "}<b className="text-ink">{bytesToMbps(sum(incomingBytes))}</b> Mbps {locale.statistics.incoming.toLowerCase()}
            {" · "}<b className="text-ink">{bytesToMbps(sum(outgoingBytes))}</b> Mbps {locale.statistics.outgoing.toLowerCase()}
          </p>
        )}
      </div>

      {streams.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <SearchInput
            label={locale.statistics.search}
            value={search}
            setValue={setSearch}
            classNames="w-full sm:w-72"
          />
          {(Object.keys(filters) as Filter[]).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`kk-plain h-10 rounded-lg border px-3 font-medium ${filter === name ? "border-mark bg-pick" : "border-line-2 hover:bg-hover"}`}
            >
              {filterNames[name]} <span className="tabular-nums">{found.filter(filters[name]).length}</span>
            </button>
          ))}
        </div>
      )}

      {message && <p className="rounded-xl border border-dashed border-line-2 px-4 py-12 text-center text-ink-2">{message}</p>}

      {visible.map((status) => (
        <StreamStatistics
          key={status.streamKey}
          status={status}
          samples={bitrateHistory[status.streamKey] ?? []}
          nowMs={nowMs}
          moving={movingStreams.has(status.streamKey)}
        />
      ))}
    </div>
  );
};

export default Statistics;
