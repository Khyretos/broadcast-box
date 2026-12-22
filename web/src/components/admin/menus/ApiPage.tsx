import { useContext, useState } from "react";
import { LocaleContext } from "../../../providers/LocaleProvider";

interface ApiSettingsResult {
  name: string
  value: string
}

const ApiPage = () => {
  const { locale } = useContext(LocaleContext)
  const [response] = useState<ApiSettingsResult[]>()

  return (
    <div className="p-2 w-full max-w-6xl mx-auto">
      <h1 className="mb-4 text-xl font-bold">{locale.admin_page_api.title}</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full rounded-lg shadow">
          <thead className="text-ink-2">
            <tr>
              <th className="px-4 py-2 text-left">{locale.admin_page_api.table_header_setting_name}</th>
              <th className="px-4 py-2 text-left">{locale.admin_page_api.table_header_value}</th>
            </tr>
          </thead>
          <tbody>
            {response?.map((setting, index) => {
              return (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2 font-medium ">{setting.name}</td>
                  <td className="px-4 py-2 font-medium ">{setting.value}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default ApiPage;
