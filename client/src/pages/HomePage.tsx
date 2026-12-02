import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { RecordCard } from "../components/RecordCard.tsx";
import type { RecordSummary } from "../components/RecordCard.tsx";

export function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [records, setRecords] = useState<RecordSummary[] | null>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/records?limit=5");
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      setRecords(await res.json());
    }
    load();
  }, [navigate]);

  if (!records) return <p>{t("detail.loading")}</p>;

  return (
    <div>
      <div className="mb-4 flex items-center">
        <h1 className="text-2xl font-bold">{t("pages.home")}</h1>
        <Link
          to="/records/new"
          className="ml-auto rounded bg-blue-600 px-4 py-2 hover:bg-blue-500"
        >
          {t("home.newRecord")}
        </Link>
      </div>
      <h2 className="mb-2 font-bold">{t("home.recent")}</h2>
      {records.length === 0 && (
        <p className="text-neutral-400">{t("home.empty")}</p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2">
        {records.map((record) => (
          <li key={record.id}>
            <RecordCard record={record} />
          </li>
        ))}
      </ul>
      <Link to="/records" className="mt-4 block text-blue-400">
        {t("home.seeAll")}
      </Link>
    </div>
  );
}
