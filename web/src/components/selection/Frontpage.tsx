import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router'
import AvailableStreams from "./AvailableStreams";
import { HeaderContext } from '../../providers/HeaderProvider';
import { LocaleContext } from '../../providers/LocaleProvider';
import Button from '../shared/Button';
import Card from '../shared/Card';
import Toggle from '../shared/Toggle';
import Input from '../shared/Input';

const Frontpage = () => {
	const { locale } = useContext(LocaleContext)
	const { setTitle } = useContext(HeaderContext)
	const [streamType, setStreamType] = useState<'Watch' | 'Share'>('Watch');
	const [streamKey, setStreamKey] = useState("")
	const navigate = useNavigate()

	useEffect(() => setTitle(""), [setTitle])

	const onSubmit = () => {
		if (streamKey === '') {
			return;
		}

		navigate(streamType === "Share" ? `/publish/${streamKey}` : `/${streamKey}`)
	}

	return (
		<div className='mx-auto grid max-w-5xl items-start gap-6 px-4 py-6 md:grid-cols-[1fr_22rem] md:py-10'>
			<AvailableStreams />

			<Card title={locale.frontpage.watch_or_stream} classNames="h-auto!">
				<Toggle
					titleLeft={locale.frontpage.toggle_watch}
					onClickLeft={() => setStreamType("Watch")}
					iconLeft='People'

					titleRight={locale.frontpage.toggle_stream}
					onClickRight={() => setStreamType("Share")}
					iconRight='Camera'

					selected={streamType === "Watch" ? "Left" : "Right"}
				/>

				<Input
					label={locale.frontpage.stream_input_label}
					value={streamKey}
					setValue={setStreamKey}
					hasAutofocus={true}
					placeholder={streamType === "Share" ?
						locale.frontpage.stream_input_placeholder_share :
						locale.frontpage.stream_input_placeholder_join}
					onEnterKeyUp={onSubmit}
				/>

				<Button
					title={streamType === "Share" ?
						locale.frontpage.stream_button_stream_start :
						locale.frontpage.stream_button_stream_join
					}
					color="Accept"
					center
					isDisabled={streamKey === ''}
					onClick={onSubmit}
					stretch
				/>
			</Card>
		</div>
	)
}

export default Frontpage
