import React, { useEffect, useRef, useState } from "react";

interface HeaderMenuOption {
  id: string;
  name: string;
  icon?: React.ReactNode;
}

interface Props {
  label: string;
  icon: React.ReactNode;
  options: HeaderMenuOption[];
  selected: string;
  onSelect: (id: string) => void;
}

// A round button with a list below it. Looks like the menu in kk-theme.css.
export default function HeaderMenu(props: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!hostRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    hostRef.current?.querySelector<HTMLElement>("[aria-checked='true']")?.focus();

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!isOpen) {
      return;
    }

    if (event.key === "Escape") {
      setIsOpen(false);
      hostRef.current?.querySelector("button")?.focus();
    }

    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (step !== 0) {
      event.preventDefault();
      const items = [...(hostRef.current?.querySelectorAll<HTMLElement>("[role='menuitemradio']") ?? [])];
      const index = items.indexOf(document.activeElement as HTMLElement);
      items[(index + step + items.length) % items.length]?.focus();
    }
  };

  return (
    <div className="kk-pick" ref={hostRef} onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-label={props.label}
        title={props.label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {props.icon}
      </button>

      {isOpen && (
        <div className="kk-menu" role="menu">
          {props.options.map((option) => (
            <button
              key={option.id}
              type="button"
              role="menuitemradio"
              aria-checked={option.id === props.selected}
              onClick={() => {
                props.onSelect(option.id);
                setIsOpen(false);
              }}
            >
              {option.icon}
              {option.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
