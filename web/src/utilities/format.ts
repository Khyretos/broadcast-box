export const bytesToMbps = (bytesPerSecond: number) => ((bytesPerSecond * 8) / 1_000_000).toFixed(1);

export const formatDuration = (ms: number): string => {
	const seconds = Math.max(0, Math.floor(ms / 1000));
	const days = Math.floor(seconds / 86_400);
	const hours = Math.floor((seconds / 3600) % 24);
	const minutes = Math.floor((seconds / 60) % 60);

	if (days > 0) {
		return `${days}d ${hours}h`;
	}
	if (hours > 0) {
		return `${hours}h ${minutes}m`;
	}
	return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
};

// Every word has to be in the text, in any order
export const matchesSearch = (search: string, ...texts: string[]): boolean => {
	const text = texts.join(" ").toLowerCase();
	return search.toLowerCase().split(/\s+/).every((word) => text.includes(word));
};
