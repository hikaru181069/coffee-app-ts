import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { optionName } from "../lib/options.ts";
import type { Option, Options } from "../lib/options.ts";

type CoffeeRecord = {
  id: number;
  name: string;
  drankOn: string;
  place: "home" | "cafe";
  rating: number | null;
  notes: string | null;
  originId: number | null;
  processId: number | null;
  roastLevelId: number | null;
  varietyIds: number[];
  flavorIds: number[];
};

export function RecordDetailPage() {
  // 1. 道具と値を用意する
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [record, setRecord] = useState<CoffeeRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [options, setOptions] = useState<Options | null>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/records/${id}`);
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      if (!res.ok) {
        setNotFound(true);
        return;
      }
      setRecord(await res.json());
    }
    load();
  }, [id, navigate]);

  useEffect(() => {
    async function loadOptions() {
      const res = await fetch("/api/options");
      setOptions(await res.json());
    }
    loadOptions();
  }, []);

  // 2. ボタンなどを押したときの処理
  async function handleDelete() {
    if (!confirm(t("detail.confirmDelete"))) return;

    const res = await fetch(`/api/records/${id}`, { method: "DELETE" });
    if (res.status === 401) {
      navigate("/login");
      return;
    }
    navigate("/records");
  }

  // 番号の並びから、合う選択肢だけを取り出す
  function pick(list: Option[], ids: (number | null)[]) {
    return list.filter((option) => ids.includes(option.id));
  }

  // 3. 画面の形を返す
  if (notFound) return <p>{t("detail.notFound")}</p>;
  if (!record) return <p>{t("detail.loading")}</p>;

  const tags = options
    ? [
        {
          label: t("form.origin"),
          param: "origin",
          options: pick(options.origins, [record.originId]),
        },
        {
          label: t("form.varieties"),
          param: "variety",
          options: pick(options.varieties, record.varietyIds),
        },
        {
          label: t("form.process"),
          param: "process",
          options: pick(options.processes, [record.processId]),
        },
        {
          label: t("form.roastLevel"),
          param: "roast",
          options: pick(options.roastLevels, [record.roastLevelId]),
        },
        {
          label: t("form.flavors"),
          param: "flavor",
          options: pick(options.flavors, record.flavorIds),
        },
      ]
    : [];

  return (
    <div className="rounded-lg border border-neutral-700 p-6">
      <h1 className="text-2xl font-bold">{record.name}</h1>
      <p className="text-sm text-neutral-400">{record.drankOn}</p>
      <p className="text-sm text-neutral-400">
        {t(`detail.place.${record.place}`)}
      </p>
      {record.rating && (
        <p className="mt-4 text-xl text-yellow-300">{record.rating}/10</p>
      )}
      {record.notes && (
        <p className="mt-4 whitespace-pre-wrap">{record.notes}</p>
      )}
      <dl className="mt-4 flex flex-col gap-2">
        {tags
          .filter((tag) => tag.options.length > 0)
          .map((tag) => (
            <div key={tag.label} className="flex gap-4">
              <dt className="w-24 shrink-0 text-neutral-400">{tag.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {tag.options.map((option) => (
                  <Link
                    key={option.id}
                    to={`/records?${tag.param}=${option.id}`}
                    className="rounded-full bg-neutral-800 px-3 py-1 text-sm hover:bg-neutral-700"
                  >
                    {optionName(option, i18n.language)}
                  </Link>
                ))}
              </dd>
            </div>
          ))}
      </dl>
      <div className="mt-6 flex gap-4">
        <Link
          to={`/records/${record.id}/edit`}
          className="rounded bg-blue-600 px-4 py-2 hover:bg-blue-500"
        >
          {t("detail.edit")}
        </Link>
        <button
          onClick={handleDelete}
          className="rounded border border-red-500 px-4 py-2 text-red-400 hover:bg-red-950"
        >
          {t("detail.delete")}
        </button>
      </div>
    </div>
  );
}
