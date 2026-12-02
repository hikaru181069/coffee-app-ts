import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { RecordCard } from "../components/RecordCard.tsx";
import type { RecordSummary } from "../components/RecordCard.tsx";

export function RecordsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [records, setRecords] = useState<RecordSummary[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/records");
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      setRecords(await res.json());
    }
    load();
  }, [navigate]);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">{t("pages.records")}</h1>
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
