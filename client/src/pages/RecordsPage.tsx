import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { RecordCard } from "../components/RecordCard.tsx";
import type { RecordSummary } from "../components/RecordCard.tsx";
import { Link, useNavigate, useSearchParams } from "react-router";

export function RecordsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();
  const [records, setRecords] = useState<RecordSummary[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/records?${query}`);
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      setRecords(await res.json());
    }
    load();
  }, [query, navigate]);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">{t("pages.records")}</h1>
      {query !== "" && (
        <p className="mb-4 text-sm text-neutral-400">
          {t("records.filtered")}{" "}
          <Link to="/records" className="text-blue-400">
            {t("records.showAll")}
          </Link>
        </p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2">
        {records.map((record) => (
          <li key={record.id}>
            <RecordCard record={record} />
          </li>
        ))}
      </ul>
    </div>
  );
}
