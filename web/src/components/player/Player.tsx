import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import PlayPauseComponent from "./components/PlayPauseComponent";
import VideoLayerSelectorComponent from "./components/VideoLayerSelectorComponent";
import AudioLayerSelectorComponent from "./components/AudioLayerSelectorComponent";
import CurrentViewersComponent from "./components/CurrentViewersComponent";
import { StreamStatus } from '../../providers/StatusProvider';
import { CurrentLayersMessage, PeerConnectionDataChannels, PeerConnectionSetup, SetupPeerConnectionProps, VideoLayerInfo } from './functions/peerconnection';
import { ChatAdapter } from '../../hooks/useChatSession';
import { ArrowsPointingOutIcon, Square2StackIcon, ScissorsIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { ChatBubbleLeftRightIcon, FilmIcon } from '@heroicons/react/24/outline';
import { Reaction, ReactionsMessage } from './functions/reactions';
import { LocaleContext } from '../../providers/LocaleProvider';
import VolumeComponent from './components/VolumeComponent';
import { StatusMessageComponent } from './components/StatusMessageComponent';

interface PlayerProps {
	streamKey: string;
	cinemaMode: boolean;
	fillContainer?: boolean;
	isChatOpen?: boolean;
	onToggleChat?(): void;
	onChatAdapterChange?(streamKey: string, adapter: ChatAdapter | undefined): void;
	onReactionSenderChange?(streamKey: string, sender: ReactionSender | undefined): void;
	onStreamStatusChange?(streamKey: string, status: StreamStatus): void;
	onCloseStream?(): void;
	isClipsOpen?: boolean;
	onToggleClips?(): void;
	onCreateClip?(): void;
}

export type ReactionSender = (reaction: Reaction) => void;

interface ReactionAnimation {
	id: number;
	x: number;
	delay: number;
	emoji: string;
	emoteUrl?: string;
}

// Cap on floating reactions, so a busy stream doesn't flood the player
const MAX_REACTION_ANIMATIONS = 24;
const MAX_ANIMATIONS_PER_EMOJI = 4;

interface FullscreenElement extends HTMLElement {
	webkitRequestFullscreen?: () => void | Promise<void>;
	msRequestFullscreen?: () => void | Promise<void>;
	webkitEnterFullscreen?: () => void;
}

const Player = (props: PlayerProps) => {
	const {
		cinemaMode,
		fillContainer = false,
		isChatOpen,
		onToggleChat,
		onChatAdapterChange,
		onReactionSenderChange,
		onStreamStatusChange,
		onCloseStream,
		isClipsOpen,
		onToggleClips,
		onCreateClip,
	} = props
	const streamKey = decodeURIComponent(props.streamKey).replace(/ /g, '_')
	const { locale } = useContext(LocaleContext)

	const [currentStreamStatus, setCurrentStreamStatus] = useState<StreamStatus>({
		streamKey: streamKey,
		motd: "",
		viewers: 0,
		isOnline: false,
	})

	const [currentLayersStatus, setCurrentLayersStatus] = useState<CurrentLayersMessage | undefined>()
	const [audioLayers, setAudioLayers] = useState<string[]>([]);
	const [videoLayers, setVideoLayers] = useState<VideoLayerInfo[]>([]);
	const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null)
	const [layerEndpoint, setLayerEndpoint] = useState<string>('')
	const [streamState, setStreamState] = useState<"Loading" | "Playing" | "Offline" | "Error">("Loading");
	const [videoOverlayVisible, setVideoOverlayVisible] = useState<boolean>(false)
	const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true)
	const [videoVolume, setVideoVolume] = useState<number>(50)
	const [reactionAnimations, setReactionAnimations] = useState<ReactionAnimation[]>([])
	const [dataChannels, setDataChannels] = useState<PeerConnectionDataChannels | undefined>()

	const clickDelay = 250;
	const videoRef = useRef<HTMLVideoElement>(null);
	const layerEndpointRef = useRef<string>('');
	const videoOverlayVisibleTimeoutRef = useRef<number | undefined>(undefined);
	const reactionAnimationIdRef = useRef(0);
	const lastClickTimeRef = useRef(0);
	const clickTimeoutRef = useRef<number | undefined>(undefined);
	const streamVideoPlayerId = streamKey + "_videoPlayer";
	const setVideoRef = useCallback((element: HTMLVideoElement | null) => {
		videoRef.current = element
		setVideoElement(element)
	}, [])
	const isPictureInPictureSupported = videoElement !== null
		&& document.pictureInPictureEnabled
		&& typeof videoElement.requestPictureInPicture === 'function'

	const peerConnectionConfig = useMemo<SetupPeerConnectionProps>(() => ({
		streamKey: streamKey,
		videoRef: videoRef,
		layerEndpointRef: layerEndpointRef,
		onStateChange: (state) => console.log("PeerConnection.onStateChange", state),
		onStreamRestart: () => console.log("PeerConnection.onStreamRestart: Missing setup"),
		onAudioLayerChange: (layers) => setAudioLayers(layers),
		onVideoLayerChange: (layers) => setVideoLayers(layers),
		onLayerEndpointChange: (endpoint) => setLayerEndpoint(endpoint),
		onLayerStatus: (status) => setCurrentLayersStatus(status),
		onStreamStatus: (status) => {
			setCurrentStreamStatus(status)
			onStreamStatusChange?.(streamKey, status)

			if (!status.isOnline) {
				setStreamState("Offline")
				return
			}

			const videoElement = videoRef.current
			if (videoElement !== null && !videoElement.paused && videoElement.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
				setStreamState("Playing")
				return
			}

			setStreamState("Loading")
		},
		onError: () => setStreamState("Error"),
		onDataChannelsChange: (channels, active) => {
			setDataChannels((current) => active ? channels : current === channels ? undefined : current)
		},
	}), [onStreamStatusChange, streamKey])

	const addReactionAnimations = useCallback((message: Pick<ReactionsMessage, "counts" | "emotes">) => {
		const added: ReactionAnimation[] = [];
		const add = (count: number, content: Pick<ReactionAnimation, "emoji" | "emoteUrl">) => {
			for (let i = 0; i < Math.min(count, MAX_ANIMATIONS_PER_EMOJI); i++) {
				reactionAnimationIdRef.current += 1;
				added.push({
					id: reactionAnimationIdRef.current,
					x: Math.round((Math.random() - 0.5) * 40),
					delay: Math.round(Math.random() * 250),
					...content,
				});
			}
		};

		for (const emoji of Object.keys(message.counts ?? {})) {
			if (emoji.length <= 32) {
				add(message.counts[emoji], { emoji });
			}
		}
		for (const emote of message.emotes ?? []) {
			if (typeof emote.url === "string" && emote.url.startsWith("https://")) {
				add(emote.count, { emoteUrl: emote.url, emoji: emote.code });
			}
		}

		if (added.length > 0) {
			setReactionAnimations((current) => [...current, ...added].slice(-MAX_REACTION_ANIMATIONS));
		}
	}, []);

	const handleEnterFullscreen = () => {
		const videoElement = videoRef.current as FullscreenElement | null;
		if (!videoElement) {
			return;
		}

		try {
			if (videoElement.requestFullscreen) {
				void videoElement.requestFullscreen().catch((err) => {
					console.error("VideoPlayer_RequestFullscreen", err);
				});
			} else if (videoElement.webkitRequestFullscreen) {
				void videoElement.webkitRequestFullscreen();
			} else if (videoElement.msRequestFullscreen) {
				void videoElement.msRequestFullscreen();
			} else if (videoElement.webkitEnterFullscreen) {
				videoElement.webkitEnterFullscreen();
			}
		} catch (err) {
			console.error("VideoPlayer_RequestFullscreen", err)
		}
	};


	const resetTimer = useCallback((isVisible: boolean) => {
		setVideoOverlayVisible(isVisible);

		if (videoOverlayVisibleTimeoutRef) {
			clearTimeout(videoOverlayVisibleTimeoutRef.current)
		}

		videoOverlayVisibleTimeoutRef.current = setTimeout(() => {
			setVideoOverlayVisible(false)
		}, 2500)
	}, [])

	const handleVideoPlayerClick = () => {
		lastClickTimeRef.current = Date.now();

			clickTimeoutRef.current = setTimeout(() => {
				const timeSinceLastClick = Date.now() - lastClickTimeRef.current;
				if (timeSinceLastClick >= clickDelay && (timeSinceLastClick - clickDelay) < 5000) {
					if (videoRef.current?.paused) {
						void videoRef.current.play()
					} else {
						videoRef.current?.pause()
					}
				}
			}, clickDelay);
	};

	const handleVideoPlayerDoubleClick = () => {
		clearTimeout(clickTimeoutRef.current);
		lastClickTimeRef.current = 0;
		handleEnterFullscreen();
	};

	const stopOverlayClickPropagation = (event: MouseEvent<HTMLElement>) => {
		event.preventDefault();
		event.stopPropagation();
	};

	useEffect(() => {
		const player = document.getElementById(streamVideoPlayerId)
		const handleMouseUp = () => resetTimer(true)
		const handleMouseMove = () => resetTimer(true)
		const handleMouseEnter = () => resetTimer(true)
		const handleMouseLeave = () => resetTimer(false)
		player?.addEventListener('mouseup', handleMouseUp)
		player?.addEventListener('mousemove', handleMouseMove)
		player?.addEventListener('mouseenter', handleMouseEnter)
		player?.addEventListener('mouseleave', handleMouseLeave)

		let currentPeerConnection: RTCPeerConnection | null = null
		let disposed = false
		// Reconnect with backoff (1 s doubling to 15 s) instead of freezing when the connection drops
		let retryDelay = 1000
		let retryTimer: ReturnType<typeof setTimeout> | undefined
		const scheduleReconnect = () => {
			if (disposed) {
				return
			}
			clearTimeout(retryTimer)
			const delay = retryDelay
			retryDelay = Math.min(retryDelay * 2, 15000)
			retryTimer = setTimeout(setupPeerConnection, delay)
		}
		const beforeUnloadHandler = () => currentPeerConnection?.close()
		window.addEventListener("beforeunload", beforeUnloadHandler)

		const setupPeerConnection = () => {
			clearTimeout(retryTimer)
			const setupProps: SetupPeerConnectionProps = {
				...peerConnectionConfig,
				onStreamRestart: setupPeerConnection,
				onConnectionLost: scheduleReconnect,
			}

			PeerConnectionSetup(setupProps)
				.then((peerConnection) => {
					if (disposed) {
						peerConnection.close()
						return
					}
					currentPeerConnection = peerConnection
					peerConnection.addEventListener('connectionstatechange', () => {
						if (peerConnection.connectionState === 'connected') {
							retryDelay = 1000
						}
					})
				})
				.catch((err) => {
					console.log("PeerConnectionConfig.Error", err)
					scheduleReconnect()
				})
		}

		setupPeerConnection()

		return () => {
			disposed = true
			player?.removeEventListener('mouseup', handleMouseUp)
			player?.removeEventListener('mouseenter', handleMouseEnter)
			player?.removeEventListener('mouseleave', handleMouseLeave)
			player?.removeEventListener('mousemove', handleMouseMove)

			window.removeEventListener("beforeunload", beforeUnloadHandler)
			clearTimeout(retryTimer)
			currentPeerConnection?.close()
			clearTimeout(videoOverlayVisibleTimeoutRef.current)
		}
	}, [peerConnectionConfig, resetTimer, streamVideoPlayerId])

	useEffect(() => {
		const adapter = dataChannels?.chatAdapter;
		if (!adapter) {
			return;
		}

		onChatAdapterChange?.(streamKey, adapter);

		return () => {
			onChatAdapterChange?.(streamKey, undefined);
		};
	}, [dataChannels, onChatAdapterChange, streamKey]);

	useEffect(() => {
		const channel = dataChannels?.reactionDataChannel;
		if (!channel) {
			return;
		}

		// The server sends every reaction back to all viewers, the sender included
		const sendReaction = (reaction: Reaction) => {
			if (channel.readyState !== "open") {
				return;
			}

			try {
				channel.send(JSON.stringify(reaction.emote
					? { type: "reaction", emote: reaction.emote }
					: { type: "reaction", emoji: reaction.emoji }));
			} catch (error) {
				console.log("ReactionDataChannel.Send.Error", error);
			}
		};
		const updateSender = () => {
			onReactionSenderChange?.(streamKey, channel.readyState === "open" ? sendReaction : undefined);
		};
		const handleMessage = (event: MessageEvent) => {
			if (typeof event.data !== "string") {
				return;
			}

			try {
				const payload = JSON.parse(event.data) as Partial<ReactionsMessage>;
				if (payload.type === "reactions") {
					addReactionAnimations({ counts: payload.counts ?? {}, emotes: payload.emotes });
				}
			} catch {
				return;
			}
		};

		channel.addEventListener("open", updateSender);
		channel.addEventListener("close", updateSender);
		channel.addEventListener("error", updateSender);
		channel.addEventListener("message", handleMessage);
		updateSender();

		return () => {
			channel.removeEventListener("open", updateSender);
			channel.removeEventListener("close", updateSender);
			channel.removeEventListener("error", updateSender);
			channel.removeEventListener("message", handleMessage);
			onReactionSenderChange?.(streamKey, undefined);
		};
	}, [addReactionAnimations, dataChannels, onReactionSenderChange, streamKey]);

	return (
		<div className={`w-full flex items-end ${fillContainer ? "h-full" : ""}`}>
			<div
				key={`${streamVideoPlayerId}`}
				id={streamVideoPlayerId}
				className={`inline-block w-full relative z-0 rounded-md ${fillContainer ? "h-full" : "aspect-video"}`}
				style={cinemaMode ? {
					maxHeight: '100vh',
					maxWidth: '100vw',
				} : {}}>

				<div className="absolute flex rounded-md w-full h-full">

				<div
					onClick={handleVideoPlayerClick}
					onDoubleClick={handleVideoPlayerDoubleClick}
					className={`
					absolute
					rounded-md
					w-full
					h-full
					z-20
					${streamState !== "Playing" && "bg-gray-950"}
					${streamState === "Playing" && `
						transition-opacity
						duration-500
						hover: ${videoOverlayVisible ? 'opacity-100' : 'opacity-0'}
						${!videoOverlayVisible ? 'cursor-none' : 'cursor-default'}
					`}
				`}
				>

					{/*Buttons */}
						{videoElement !== null && (
						<div className="absolute bottom-0 h-8 w-full flex place-items-end z-30">
							<div
								onClick={stopOverlayClickPropagation}
								onDoubleClick={stopOverlayClickPropagation}
								className="player-drag-handle bg-blue-950 w-full flex flex-row gap-2 h-1/14 p-1 max-h-8 min-h-8 rounded-md cursor-move">

								<span className="player-drag-cancel flex h-full items-center cursor-pointer">
									<PlayPauseComponent videoRef={videoRef} />
								</span>

								<span className="player-drag-cancel flex h-full items-center cursor-pointer">
									<VolumeComponent
										isMuted={isVideoMuted}
										volume={videoVolume}
										onVolumeChanged={(newValue) => {
											if (videoRef.current) {
												videoRef.current.volume = newValue / 100
											}
										}}
										onStateChanged={(newState) => {
											if (videoRef.current) {
												videoRef.current.muted = newState
											}
										}}
									/>
								</span>

								<div className="w-full pointer-events-none"></div>

								<span className="player-drag-cancel flex h-full items-center cursor-default">
									<CurrentViewersComponent currentViewersCount={currentStreamStatus?.viewers ?? 0} />
								</span>
								{!!onCreateClip && currentStreamStatus.isOnline && (
									<span className="player-drag-cancel flex h-full items-center cursor-pointer" title={locale.clips.button_create_title}>
										<ScissorsIcon className="h-5 w-5" onClick={onCreateClip} />
									</span>
								)}
								<span className="player-drag-cancel flex h-full items-center cursor-pointer">
									<VideoLayerSelectorComponent layers={videoLayers} layerEndpoint={layerEndpoint} hasPacketLoss={false} currentLayer={currentLayersStatus?.videoLayerCurrent ?? ""} />
								</span>

								{audioLayers.length > 1 && (
									<span className="player-drag-cancel flex h-full items-center cursor-pointer">
										<AudioLayerSelectorComponent layers={audioLayers} layerEndpoint={layerEndpoint} hasPacketLoss={false} currentLayer={currentLayersStatus?.videoLayerCurrent ?? ""} />
									</span>
								)}

								{isPictureInPictureSupported && (
									<Square2StackIcon className="player-drag-cancel cursor-pointer" onClick={() => videoElement.requestPictureInPicture()} />
								)}
								<ArrowsPointingOutIcon className="player-drag-cancel cursor-pointer" onClick={handleEnterFullscreen} />
							</div>
						</div>)
					}

					{/* Status messages */}
					<StatusMessageComponent
						streamKey={streamKey}
						state={streamState}
					/>

					<div
						onDoubleClick={stopOverlayClickPropagation}
						className="absolute top-2 right-2 flex flex-row gap-2 pointer-events-auto z-60">
					{!!onToggleClips && (
						<button
							onClick={(e) => {
								e.preventDefault();
								e.stopPropagation();
								onToggleClips();
							}}
							title={locale.clips.button_toggle_title}
							className={`p-2 rounded-full border ${isClipsOpen ? 'bg-purple-600 border-purple-500 text-white' : 'bg-black/60 border-gray-700 text-gray-200 hover:bg-gray-800'}`}
						>
							<FilmIcon className="h-5 w-5" />
						</button>
					)}

					{!!onToggleChat && (
						<button
							onClick={(e) => {
								e.preventDefault();
								e.stopPropagation();
								onToggleChat();
							}}
							className={`p-2 rounded-full border ${isChatOpen ? 'bg-blue-600 border-blue-500 text-white' : 'bg-black/60 border-gray-700 text-gray-200 hover:bg-gray-800'}`}
						>
							<ChatBubbleLeftRightIcon className="h-5 w-5" />
						</button>
					)}

						{!!onCloseStream && (
							<button
								onClick={(e) => {
									e.preventDefault();
									e.stopPropagation();
									onCloseStream();
								}}
								className="p-2 rounded-full bg-red-400 hover:bg-red-500">
								<XMarkIcon className="h-6 w-6 text-black" />
							</button>
						)}
					</div>

				</div>

					<video
						key={`${streamVideoPlayerId}_video`}
						ref={setVideoRef}
					autoPlay
					muted={isVideoMuted}
					playsInline
					className="rounded-md w-full h-full relative bg-gray-950"
					onPlaying={() => setStreamState("Playing")}
					onLoadStart={() => setStreamState("Loading")}
					onVolumeChange={(event) => {
						setIsVideoMuted(event.currentTarget.muted)
						setVideoVolume(Math.round(event.currentTarget.volume * 100))
					}}
						onLoadedData={(event) => {
							console.log("VideoPlayer.onLoadedMetadata", event)
							event.currentTarget.volume = videoVolume / 100
							event.currentTarget.play()
						}}
					onError={(error) => console.log("VideoPlayer.Error", error)}
					onErrorCapture={(error) => console.log("VideoPlayer.ErrorCapture", error)}
					onEnded={() => setStreamState("Offline")}
				/>

					<div className="pointer-events-none absolute right-5 bottom-10 z-70 h-20 w-14 overflow-visible">
						{reactionAnimations.map((reaction) => (
							<span
								key={reaction.id}
								className="animate-reaction-float absolute right-0 bottom-0 text-2xl leading-none opacity-0 drop-shadow"
								style={{ "--reaction-x": `${reaction.x}px`, animationDelay: `${reaction.delay}ms` } as CSSProperties}
								onAnimationEnd={() => setReactionAnimations((current) => current.filter((item) => item.id !== reaction.id))}
							>
								{reaction.emoteUrl
									? <img src={reaction.emoteUrl} alt={reaction.emoji} className="h-8 w-auto max-w-12 object-contain" />
									: reaction.emoji}
							</span>
						))}
					</div>

				</div>
			</div>
		</div>
	)
}

export default Player
