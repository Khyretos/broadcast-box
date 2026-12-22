import { useContext, useEffect, useState } from "react";
import { LocaleContext } from "../../../providers/LocaleProvider";
import SearchInput from "../../shared/SearchInput";
import { matchesSearch } from "../../../utilities/format";
import {
  clearAdminToken,
  getAdminAuthorizationHeader,
  isInvalidAdminSessionResponse,
} from "../adminAuth";

const LoggingPage = () => {
  const { locale } = useContext(LocaleContext)
  const [response, setResponse] = useState<string>()
  const [search, setSearch] = useState("")

  const getLogs = () => {
    fetch(`/api/admin/logging`, {
      method: "GET",
      headers: {
        Authorization: getAdminAuthorizationHeader(),
      },
    })
      .then((result) => {
        if (isInvalidAdminSessionResponse(result.status)) {
          clearAdminToken()
          return;
        }

        return result.text();
      })
      .then((result) => {
        const reversed: string[] = result?.split('\n').reverse() ?? [""]
        setResponse(() => reversed.join('\n').toString())
      });
  };

  useEffect(() => getLogs(), [])

  return (
    <div className="flex flex-col p-2 w-full max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-xl font-bold">{locale.admin_page_logging.title}</h1>
        <SearchInput
          label={locale.admin_page_logging.search}
          value={search}
          setValue={setSearch}
          classNames="ms-auto w-full sm:w-64"
        />
      </div>

      <div className="whitespace-pre-wrap break-words overflow-y-auto max-h-250 font-mono text-sm">
        {response?.split('\n').filter((line) => matchesSearch(search, line)).join('\n')}
      </div>
    </div>
  );
}
export default LoggingPage;
