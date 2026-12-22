import React, { useContext } from "react";
import { LocaleContext } from "../../providers/LocaleProvider";

interface Props {
	title?: string;
	subTitle?: string;
	placeholder?: string;
	children?: React.ReactNode;
	classNames?: string;

	onAccept?: () => void;
	onDeny?: () => void;
}

export default function Card(props: Props) {
	const { locale } = useContext(LocaleContext)

	return (
		<div
			className={`flex flex-col gap-3 p-4 rounded-xl bg-surface h-full border border-line ${props.classNames ?? ""}`}
			onClick={(e) => e.stopPropagation()}
		>
			{!!props.title && (
				<h2 className="text-lg font-semibold">{props.title}</h2>
			)}
			{!!props.subTitle && <p className="text-ink-2">{props.subTitle}</p>}

			{props.children}

			{props.onAccept !== undefined ||
				(props.onDeny !== undefined && (
					<div className="flex flex-row justify-items-stretch gap-4 ">
						{props.onAccept !== null && (
							<button
								className="kk-btn kk-solid rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent hover:bg-accent-hover"
								onClick={() => props.onAccept?.()}
							>
								{locale.shared_component_card.button_accept}
							</button>
						)}
					</div>
				))}
		</div>
	);
}
