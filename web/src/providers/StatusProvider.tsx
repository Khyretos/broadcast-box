import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface StreamStatus {
	streamKey: string;
	motd: string;
	viewers: number;
	isOnline: boolean;
}

export interface WhepSession {
	id: string;

	audioLayerCurrent: string;
	audioTimestamp: string;
	audioPacketsWritten: number;
	audioSequenceNumber: number;

	videoBitrate: number;
	videoLayerCurrent: string;
	videoTimestamp: string;
	videoPacketsWritten: number;
	videoSequenceNumber: number;

	sequenceNumber: number;
	timestamp: number;
}

export interface StatusResult {
	streamKey: string;
	motd: string;
	streamStart: Date;

	videoTracks: VideoTrack[];
	audioTracks: AudioTrack[];

	sessions: WhepSession[];
}

interface VideoTrack {
	rid: string;
	bitrate: number;
	packetsReceived: number;
	packetsDropped: number;
	lastKeyframe: string;
}

interface AudioTrack {
	rid: string;
	packetsReceived: number;
	packetsDropped: number;
}

interface StatusProviderProps {
	children: React.ReactNode;
}

const STATUS_POLL_INTERVAL_MS = 5000;

// How far back the bitrate charts look
export const BITRATE_WINDOW_MS = 10 * 60 * 1000;

export interface BitrateSample {
	time: number;
	bytesPerSecond: number;
}

type BitrateHistory = Record<string, BitrateSample[]>;

// Streams that are no longer live are left out, so their history goes too
const addBitrateSamples = (history: BitrateHistory, result: StatusResult[], time: number): BitrateHistory => {
	const next: BitrateHistory = {};
	for (const status of result) {
		next[status.streamKey] = [
			...(history[status.streamKey] ?? []).filter((sample) => time - sample.time <= BITRATE_WINDOW_MS),
			{ time, bytesPerSecond: status.videoTracks.reduce((sum, track) => sum + track.bitrate, 0) },
		];
	}
	return next;
};

class FetchError extends Error {
	status: number;

	constructor(message: string, status: number) {
		super(message);
		this.status = status;
	}
}

const countVideoPackets = (result: StatusResult[]) => new Map(result.map((status) =>
	[status.streamKey, status.videoTracks.reduce((sum, track) => sum + track.packetsReceived, 0)]));

// A stream seen for the first time counts as moving once it has sent anything
const streamsWithNewPackets = (before: Map<string, number>, after: Map<string, number>): ReadonlySet<string> =>
	new Set([...after].filter(([streamKey, packets]) => packets !== (before.get(streamKey) ?? 0)).map(([streamKey]) => streamKey));

const fetchStatus = (
	onSuccess?: (statusResults: StatusResult[]) => void,
	onError?: (error: FetchError) => void
) =>
	fetch(`/api/status`, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json'
		}
	}).then(result => {
		if (result.status === 503) {
			throw new FetchError('Status API disabled', result.status);
		}
		if (!result.ok) {
			throw new FetchError('Unknown error when calling status', result.status);
		}
		return result.json()
	})
		// The server says null when nobody is live
		.then((result: StatusResult[] | null) => onSuccess?.(result ?? []))
		.catch((err: FetchError) => onError?.(err));

interface StatusProviderContextProps {
	activeStreamsStatus: StatusResult[] | undefined
	bitrateHistory: BitrateHistory
	// Streams that really send video right now; only these move on the page
	movingStreams: ReadonlySet<string>
	isStatusDisabled: boolean
	currentStreamStatus: StreamStatus | undefined,
	refreshStatus: () => void
	subscribe: () => void
	unsubscribe: () => void

	setCurrentStreamStatus: (status: StreamStatus) => void
}

export const StatusContext = React.createContext<StatusProviderContextProps>({
	activeStreamsStatus: undefined,
	bitrateHistory: {},
	movingStreams: new Set(),
	isStatusDisabled: false,
	currentStreamStatus: undefined,
	refreshStatus: () => { },
	subscribe: () => { },
	unsubscribe: () => { },
	setCurrentStreamStatus: () => { }
});

export function StatusProvider(props: StatusProviderProps) {
	const [streamStatus, setStreamStatus] = useState<StatusResult[] | undefined>(undefined)
	const [bitrateHistory, setBitrateHistory] = useState<BitrateHistory>({})
	const [movingStreams, setMovingStreams] = useState<ReadonlySet<string>>(new Set())
	const packetCounts = useRef<Map<string, number>>(new Map())
	const [isStatusDisabled, setIsStatusDisabled] = useState(false)
	const [currentStreamStatus, setCurrentStreamStatusState] = useState<StreamStatus | undefined>(undefined)
	const intervalRef = useRef<number | undefined>(undefined)
	const subscribers = useRef<number>(0)

	const fetchStatusResultHandler = useCallback((result: StatusResult[]) => {
		setStreamStatus(() => result);
		setIsStatusDisabled(false);
		// The server keeps the last bitrate of a stream that hangs, so look at whether packets still come in
		const counts = countVideoPackets(result);
		setMovingStreams(streamsWithNewPackets(packetCounts.current, counts));
		packetCounts.current = counts;
		const now = Date.now();
		setBitrateHistory((history) => addBitrateSamples(history, result, now));
	}, [])

	const fetchStatusErrorHandler = useCallback((error: FetchError) => {
		setMovingStreams(new Set());
		if (error.status === 503) {
			setStreamStatus(() => undefined);
			setIsStatusDisabled(true);
		}
	}, [])

	const refreshStatus = useCallback(async () => {
		await fetchStatus(fetchStatusResultHandler, fetchStatusErrorHandler)
	}, [fetchStatusErrorHandler, fetchStatusResultHandler])

	const refreshStatusContext = useCallback(() => {
		void refreshStatus()
	}, [refreshStatus])

	const stopFetching = useCallback(() => {
		clearInterval(intervalRef.current)
		intervalRef.current = undefined
		packetCounts.current = new Map()
		setMovingStreams(new Set())
	}, [])

	const startFetching = useCallback(() => {
		if (!intervalRef.current) {
			intervalRef.current = setInterval(() => {
				void refreshStatus()
			}, STATUS_POLL_INTERVAL_MS)
		}
	}, [refreshStatus])

	const subscribe = useCallback(() => {
		subscribers.current++;

		if (subscribers.current >= 1) {
			startFetching()
		}
	}, [startFetching])

	const unsubscribe = useCallback(() => {
		subscribers.current--;

		if (subscribers.current === 0) {
			stopFetching()
		}
	}, [stopFetching])

	const setCurrentStreamStatus = useCallback((value: StreamStatus) => {
		setCurrentStreamStatusState(() => value)
	}, [])

	useEffect(() => stopFetching, [stopFetching])

	useEffect(() => {
		document.documentElement.toggleAttribute('data-busy', movingStreams.size > 0)
	}, [movingStreams])

	const state = useMemo<StatusProviderContextProps>(() => ({
		activeStreamsStatus: streamStatus,
		bitrateHistory: bitrateHistory,
		movingStreams: movingStreams,
		isStatusDisabled: isStatusDisabled,
		currentStreamStatus: currentStreamStatus,
		refreshStatus: refreshStatusContext,
		subscribe: subscribe,
		unsubscribe: unsubscribe,
		setCurrentStreamStatus: setCurrentStreamStatus
	}), [bitrateHistory, movingStreams, currentStreamStatus, isStatusDisabled, refreshStatusContext, setCurrentStreamStatus, streamStatus, subscribe, unsubscribe]);

	return (
		<StatusContext.Provider value={state}>
			{props.children}
		</StatusContext.Provider>
	);
}
