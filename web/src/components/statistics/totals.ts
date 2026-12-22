import { StatusResult } from "../../providers/StatusProvider";

export const incomingBytes = (status: StatusResult) =>
  status.videoTracks.reduce((sum, track) => sum + track.bitrate, 0);

export const outgoingBytes = (status: StatusResult) =>
  status.sessions.reduce((sum, session) => sum + session.videoBitrate, 0);

// Percentage of all packets of the stream, video and audio together
export const packetLoss = (status: StatusResult) => {
  const tracks = [...status.videoTracks, ...status.audioTracks];
  const dropped = tracks.reduce((sum, track) => sum + track.packetsDropped, 0);
  const total = tracks.reduce((sum, track) => sum + track.packetsReceived, 0) + dropped;

  return total === 0 ? 0 : (dropped / total) * 100;
};
