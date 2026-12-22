import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import Card from "../shared/Card";
import Button from "../shared/Button";
import StatusPage from "./menus/StatusPage";
import ProfilesPage from "./menus/ProfilesPage";
import ApiPage from "./menus/ApiPage";
import LoggingPage from "./menus/LoggingPage";
import { LocaleContext } from "../../providers/LocaleProvider";
import { clearAdminToken } from "./adminAuth";
const AdminFrontpage = () => {
  const navigation = useNavigate();
  const { locale } = useContext(LocaleContext)
  const [currentMenu, setCurrentMenu] = useState<string>("Status");

  const onChangeMenu = (name: string) => setCurrentMenu(() => name);
  const logout = () => {
    clearAdminToken();
    navigation("/");
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6">
      <h2 className="text-xl font-bold">{locale.admin_page.title}</h2>

      <div className="flex w-full flex-col gap-4 md:flex-row">
        <div className="md:w-56">
          <Card title={locale.admin_page.menu_settings}>
            <div className="flex flex-col gap-2">
              <Button title={locale.admin_page.menu_status} stretch color={currentMenu === "Status" ? "Accept" : undefined} onClick={() => onChangeMenu("Status")} />
              <Button title={locale.admin_page.menu_profiles} stretch color={currentMenu === "Profiles" ? "Accept" : undefined} onClick={() => onChangeMenu("Profiles")} />
              <Button title={locale.admin_page.menu_api} stretch onClick={() => onChangeMenu("API")} isDisabled />
              <Button title={locale.admin_page.menu_logging} stretch color={currentMenu === "Logging" ? "Accept" : undefined} onClick={() => onChangeMenu("Logging")} />
            </div>

            <div className="flex flex-col gap-2">
              <Button title={locale.admin_page.menu_settings} stretch onClick={() => onChangeMenu("Settings")} isDisabled />
              <Button title={locale.admin_page.menu_logout} stretch onClick={logout} />
            </div>
          </Card>
        </div>

        <div className="min-w-0 flex-1">
          <Card>
            {currentMenu === "Status" && <StatusPage />}
            {currentMenu === "Profiles" && <ProfilesPage />}
            {currentMenu === "API" && <ApiPage />}
            {currentMenu === "Logging" && <LoggingPage />}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminFrontpage;
