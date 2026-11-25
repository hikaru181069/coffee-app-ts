import { useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { RecordForm } from "../components/RecordForm.tsx";
import type { RecordValues } from "../components/RecordForm.tsx";

export function NewRecordPage() {
  // 1. 道具と値を用意する
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // 2. ボタンなどを押したときの処理
  async function handleSubmit(values: RecordValues) {
    const res = await fetch("/api/records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (res.status === 401) {
      navigate("/login");
      return;
    }
    if (!res.ok) {
      const body = await res.json();
      setError(body.error.code);
      return;
    }
    const record = await res.json();
    navigate(`/records/${record.id}`);
  }

  // 3. 画面の形を返す
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">{t("pages.newRecord")}</h1>
      <RecordForm error={error} onSubmit={handleSubmit} />
    </div>
  );
}
