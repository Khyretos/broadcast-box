import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";

interface Props {
  label: string;
  value: string;
  setValue: (value: string) => void;
  classNames?: string;
}

export default function SearchInput(props: Props) {
  return (
    <div className={`relative ${props.classNames ?? ""}`}>
      <MagnifyingGlassIcon className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-2" />
      <input
        type="search"
        aria-label={props.label}
        placeholder={props.label}
        value={props.value}
        onChange={(e) => props.setValue(e.target.value)}
        className="h-10 w-full rounded-lg border border-line-2 bg-input ps-10 pe-3 text-ink placeholder:text-ink-2"
      />
    </div>
  );
}
