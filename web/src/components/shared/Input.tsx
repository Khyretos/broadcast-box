import { Dispatch, SetStateAction, useId } from "react";

interface Props {
  label?: string;
  value?: string;
  setValue: Dispatch<SetStateAction<string>>;

  onKeyUp?: () => void;
  onEnterKeyUp?: () => void;
  placeholder?: string;
  classNames?: string;
  hasAutofocus?: boolean;
}

export default function Input(props: Props) {
  const id = useId()

  return (
    <div>
      {props.label && (
        <label htmlFor={id} className='block text-sm font-semibold mb-1.5'>
          {props.label}
        </label>
      )}

      <input
        id={id}
        type='text'
        value={props.value}
        placeholder={props.placeholder}
        autoFocus={props.hasAutofocus}
        onChange={(e) => props.setValue(() => (e.target.value))}
        onKeyUp={(e => {
          if (e.key === "Enter") {
            props.onEnterKeyUp?.()
          } else {
            props.onKeyUp?.()
          }
        })}
        className={`w-full rounded-lg border border-line-2 bg-input px-3 py-2.5 text-ink placeholder:text-ink-2 ${props.classNames ?? ""}`}
      />
    </div>
  );
}

