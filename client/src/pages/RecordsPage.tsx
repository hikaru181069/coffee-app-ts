import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

type CoffeeRecord = {
  id: number;
  name: string;
  drankOn: string;
  rating: number | null;
};

export function RecordsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [records, setRecords] = useState<CoffeeRecord[]>([]);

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
            <Link
              to={`/records/${record.id}`}
              className="block rounded-lg border border-neutral-700 p-4 hover:border-blue-500"
            >
              <p className="font-bold">{record.name}</p>
              <p className="text-sm text-neutral-400">{record.drankOn}</p>
              {record.rating !== null && (
                <p className="text-yellow-300">{record.rating}/10</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
