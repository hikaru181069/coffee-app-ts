import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

export function Menu() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  function switchLanguage() {
    i18n.changeLanguage(i18n.language === "ja" ? "en" : "ja");
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    navigate("/login");
  }

  return (
    <nav className="flex items-center gap-4 border-b border-neutral-700 px-4 py-3">
      <Link to="/home" className="font-bold">
        {t("pages.home")}
      </Link>
      <Link to="/records">{t("pages.records")}</Link>
      <Link to="/records/new">{t("pages.newRecord")}</Link>
      <Link to="/profile">{t("pages.profile")}</Link>
      <div className="ml-auto flex gap-2">
        <button onClick={switchLanguage}>{t("switchLanguage")}</button>
        <button onClick={handleLogout}>{t("menu.logout")}</button>
      </div>
    </nav>
  );
}
