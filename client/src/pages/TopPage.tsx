import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

export function TopPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  async function handleDemo() {
    await fetch("/api/auth/demo", { method: "POST" });
    navigate("/home");
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-4 py-16 text-center">
      <h1 className="text-3xl font-bold">{t("top.title")}</h1>
      <p className="text-neutral-400">{t("top.description")}</p>
      <button
        onClick={handleDemo}
        className="rounded bg-blue-600 px-4 py-2 hover:bg-blue-500"
      >
        {t("login.demo")}
      </button>
      <Link
        to="/login"
        className="rounded border border-neutral-700 px-4 py-2 hover:bg-neutral-900"
      >
        {t("login.submit")}
      </Link>
      <Link to="/register" className="text-blue-400">
        {t("login.toRegister")}
      </Link>
    </div>
  );
}
