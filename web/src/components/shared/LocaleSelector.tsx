import { useContext } from "react";
import { LocaleContext, LocaleTypes } from "../../providers/LocaleProvider";
import HeaderMenu from "./HeaderMenu";
import { getIcon } from "./Icons";

export default function LocaleSelector() {
  const { locale, setLocale } = useContext(LocaleContext)
  // The stored id for Danish is "dk", its locale file says "da"
  const selected = locale.locale === "da" ? "dk" : locale.locale;

  return (
    <HeaderMenu
      label={locale.navigation.language}
      icon={getIcon("Language")}
      options={LocaleTypes.map((type) => ({ id: type.locale, name: type.name }))}
      selected={selected}
      onSelect={(id) => {
        const type = LocaleTypes.find((entry) => entry.locale === id);
        if (type) {
          setLocale(type);
        }
      }}
    />
  );
}
