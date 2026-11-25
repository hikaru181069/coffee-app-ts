import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { RecordForm } from "../components/RecordForm.tsx";
import type { RecordValues } from "../components/RecordForm.tsx";

export function EditRecordPage() {
  // 1. 道具と値を用意する
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [initial, setInitial] = useState<RecordValues | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/records/${id}`);
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      if (!res.ok) {
        navigate("/records");
        return;
      }
      setInitial(await res.json());
    }
    load();
  }, [id, navigate]);

  // 2. ボタンなどを押したときの処理
  async function handleSubmit(values: RecordValues) {
    const res = await fetch(`/api/records/${id}`, {
      method: "PATCH",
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
    navigate(`/records/${id}`);
  }

  // 3. 画面の形を返す
  if (!initial) return <p>{t("detail.loading")}</p>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">{t("pages.editRecord")}</h1>
      <RecordForm initial={initial} error={error} onSubmit={handleSubmit} />
    </div>
  );
}
