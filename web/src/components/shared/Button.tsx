import { getIcon, IconType } from "./Icons";

const colorMapping = {
  Accept: "kk-btn kk-solid bg-accent text-on-accent hover:bg-accent-hover",
  Deny: "kk-plain border border-fail text-ink hover:bg-hover",
  Default: "kk-plain border border-line-2 text-ink hover:bg-hover",
}

interface Props {
  title?: string;
  subTitle?: string;
  isDisabled?: boolean;
  onClick?: () => void;

  color?: "Accept" | "Deny"
  iconLeft?: IconType
  iconRight?: IconType
  classNames?: string;

  stretch?: boolean;
  center?: boolean;
}

export default function Button(props: Props) {

  return (
    <button
      type="button"
      disabled={props.isDisabled}
      className={`flex items-center font-semibold px-4 py-2 rounded-lg disabled:opacity-50 ${props.center === true ? "justify-center" : ""} ${props.stretch ? "w-full" : "w-fit"} ${colorMapping[props.color ?? "Default"]} ${props.classNames ?? ""}`}
      onClick={props.onClick}
    >
      {props.iconLeft && (
        <div className="mr-2">
          {getIcon(props.iconLeft)}
        </div>
      )}

      <div className="flex flex-col">
        <div>
          {props.title}
        </div>
        {props.subTitle && <div className="font-normal">
          {props.subTitle}
        </div>}
      </div>

      {props.iconRight && (
        <div className="ml-2">
          {getIcon(props.iconRight)}
        </div>
      )}
    </button>
  );
}

