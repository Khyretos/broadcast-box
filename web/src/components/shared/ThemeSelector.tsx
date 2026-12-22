import { useContext, useState } from "react";
import { LocaleContext } from "../../providers/LocaleProvider";
import HeaderMenu from "./HeaderMenu";

declare global {
  interface Window {
    // Set by public/kk-theme.js, which index.html loads before the app
    kkTheme?: { set: (theme: string) => void, get: () => string };
  }
}

const swatch = (left: string, right: string) => (
  <i>
    <b style={{ background: left }} />
    <b style={{ background: right }} />
  </i>
);

export default function ThemeSelector() {
  const { locale } = useContext(LocaleContext)
  const [selected, setSelected] = useState(() => window.kkTheme?.get() ?? "auto");

  return (
    <HeaderMenu
      label={locale.navigation.theme}
      icon={
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
        </svg>
      }
      options={[
        { id: "auto", name: locale.navigation.theme_auto, icon: swatch("#f4eefc", "#0c0917") },
        { id: "kompas-light", name: locale.navigation.theme_kompas_light, icon: swatch("#f4eefc", "#5c398e") },
        { id: "kompas-dark", name: locale.navigation.theme_kompas_dark, icon: swatch("#0c0917", "#f3941f") },
        { id: "light", name: locale.navigation.theme_light, icon: swatch("#ffffff", "#161618") },
        { id: "dark", name: locale.navigation.theme_dark, icon: swatch("#111113", "#c8c8ce") },
      ]}
      selected={selected}
      onSelect={(theme) => {
        window.kkTheme?.set(theme);
        setSelected(theme);
      }}
    />
  );
}
