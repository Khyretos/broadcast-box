import React, { useContext, useRef } from "react";
import { LocaleContext } from "../../providers/LocaleProvider";

interface Props<T extends string | number> {
	title: string;
	message: string;
	placeholder?: string;
	isSecret?: boolean;
	children?: React.ReactNode;
	onAccept?: (result: T) => void;
	onChange?: (result: T) => void;
	initialValue?: T;

	canCloseOnBackgroundClick?: boolean;

	buttonAcceptText?: string;
}

export default function TextInputDialog<T extends string | number>(
	props: Props<T>,
) {
	const { locale } = useContext(LocaleContext)
	const valueRef = useRef<HTMLInputElement>(null);

	return (
		<div
			className="p-6 rounded-lg shadow-lg w-[calc(100%-2rem)] max-w-md border border-line bg-surface"
			onClick={(e) => e.stopPropagation()}
		>
			<h2 className="text-lg font-semibold">{props.title}</h2>
			<p className="mb-2">{props.message}</p>

			<input
				className="mb-4 w-full rounded-lg border border-line-2 bg-input px-3 py-2.5 text-ink placeholder:text-ink-2"
				type={props.isSecret ? "password" : "text"}
				ref={valueRef!}
				placeholder={props.placeholder}
				autoFocus
				onKeyUp={(e) => {
					if (e.key === "Enter") {
						props.onAccept?.(valueRef.current?.value as T)
					}
				}}
			/>

			{/*Buttons*/}
			<div className="flex flex-row justify-items-stretch gap-4 ">
				{props.onAccept !== null && (
					<button
						className="kk-btn kk-solid rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent hover:bg-accent-hover"
						onClick={() => props.onAccept?.(valueRef.current?.value as T)}
					>
						{props.buttonAcceptText !== undefined ? props.buttonAcceptText : locale.shared_component_text_input_dialog.button_accept}
					</button>
				)}
			</div>
		</div>
	);
}
