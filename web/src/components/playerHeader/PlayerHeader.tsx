import React from "react";

interface PlayerHeaderProps {
	children: React.ReactNode;
	headerType: "Error" | "Warning" | "Success"
}

const PlayerHeader = (props: PlayerHeaderProps) => {
	return (
		<p className={`
		${props.headerType === "Error" ? "border-fail" : ""}
		${props.headerType === "Warning" ? "border-wait" : ""}
		${props.headerType === "Success" ? "border-live" : ""}
		border
		border-s-8
		bg-surface
		px-4
		py-3
		rounded-lg
		whitespace-pre-wrap`}>
			{props.children}
		</p>
	)
}

export default PlayerHeader;
