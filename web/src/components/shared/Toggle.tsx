import { getIcon, IconType } from "./Icons";

interface Props {
  titleLeft?: string;
  titleRight?: string;
  isDisabled?: boolean;
  onClickLeft?: () => void;
  onClickRight?: () => void;

  label?: string;
  selected?: "Left" | "Right"
  color?: "Accept" | "Deny"
  iconLeft?: IconType
  iconRight?: IconType
  classNames?: string;
}

export default function Toggle(props: Props) {
  return (
    <div>
      {/* Label */}
      {props.label && (
        <label className='block text-sm font-semibold mb-1.5'>
          {props.label}
        </label>
      )}

      {/* Toggle */}
      <div className="flex rounded-lg justify-center" role="group">
        <button
          type="button"
          onClick={() => props.onClickLeft?.()}
          aria-pressed={props.selected === "Left"}
          className={`flex flex-1 items-center justify-center gap-2 border border-line-2 px-4 py-2 text-sm font-semibold rounded-s-lg ${props.selected === "Left" ? "bg-pick shadow-[inset_0_-3px_0_var(--mark)]" : "hover:bg-hover"}`}>

          {props.iconLeft && getIcon(props.iconLeft)}
          {props.titleLeft}
        </button>

        <button
          type="button"
          onClick={() => props.onClickRight?.()}
          aria-pressed={props.selected === "Right"}
          className={`flex flex-1 items-center justify-center gap-2 border border-line-2 px-4 py-2 text-sm font-semibold rounded-e-lg border-s-0 ${props.selected === "Right" ? "bg-pick shadow-[inset_0_-3px_0_var(--mark)]" : "hover:bg-hover"}`}>

          {props.iconRight && getIcon(props.iconRight)}
          {props.titleRight}
        </button>

      </div>
    </div>)
}
