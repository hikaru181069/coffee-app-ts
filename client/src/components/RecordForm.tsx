import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";

type Option = { id: number; name: string; nameEn: string };

type Options = {
  origins: Option[];
  varieties: Option[];
  processes: Option[];
  roastLevels: Option[];
  flavors: Option[];
};

// 入力欄の中身。作る画面と直す画面で、サーバーに送る形
export type RecordValues = {
  name: string;
  drankOn: string;
  place: string;
  rating: number | null;
  notes: string | null;
  originId: number | null;
  processId: number | null;
  roastLevelId: number | null;
  varietyIds: number[];
  flavorIds: number[];
};

type Props = {
  initial?: RecordValues; // 最初に入れておく中身。作る画面では渡さない
  error: string;
  onSubmit: (values: RecordValues) => void;
};

// 入力欄は文字で覚えるので、数と文字を行き来させる
function toText(value: number | null | undefined) {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value);
}

function toNumber(text: string) {
  return text === "" ? null : Number(text);
}

export function RecordForm({ initial, error, onSubmit }: Props) {
  // 1. 道具と値を用意する
  const { t, i18n } = useTranslation();
  const [name, setName] = useState(initial?.name ?? "");
  const [drankOn, setDrankOn] = useState(initial?.drankOn ?? "");
  const [place, setPlace] = useState(initial?.place ?? "home");
  const [rating, setRating] = useState(toText(initial?.rating));
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [options, setOptions] = useState<Options | null>(null);
  const [originId, setOriginId] = useState(toText(initial?.originId));
  const [processId, setProcessId] = useState(toText(initial?.processId));
  const [roastLevelId, setRoastLevelId] = useState(
    toText(initial?.roastLevelId),
  );
  const [varietyIds, setVarietyIds] = useState(initial?.varietyIds ?? []);
  const [flavorIds, setFlavorIds] = useState(initial?.flavorIds ?? []);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/options");
      setOptions(await res.json());
    }
    load();
  }, []);

  // 2. ボタンなどを押したときの処理
  function optionName(option: Option) {
    return i18n.language === "en" ? option.nameEn : option.name;
  }

  function toggle(ids: number[], id: number) {
    return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit({
      name,
      drankOn,
      place,
      rating: toNumber(rating),
      notes: notes === "" ? null : notes,
      originId: toNumber(originId),
      processId: toNumber(processId),
      roastLevelId: toNumber(roastLevelId),
      varietyIds,
      flavorIds,
    });
  }

  // 3. 画面の形を返す
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label>
        {t("form.name")}
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        {t("form.drankOn")}
        <input
          type="date"
          value={drankOn}
          onChange={(e) => setDrankOn(e.target.value)}
        />
      </label>
      <label>
        {t("form.place")}
        <select value={place} onChange={(e) => setPlace(e.target.value)}>
          <option value="home">{t("detail.place.home")}</option>
          <option value="cafe">{t("detail.place.cafe")}</option>
        </select>
      </label>
      <label>
        {t("form.origin")}
        <select value={originId} onChange={(e) => setOriginId(e.target.value)}>
          <option value="">{t("form.none")}</option>
          {options?.origins.map((o) => (
            <option key={o.id} value={o.id}>
              {optionName(o)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t("form.process")}
        <select
          value={processId}
          onChange={(e) => setProcessId(e.target.value)}
        >
          <option value="">{t("form.none")}</option>
          {options?.processes.map((o) => (
            <option key={o.id} value={o.id}>
              {optionName(o)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t("form.roastLevel")}
        <select
          value={roastLevelId}
          onChange={(e) => setRoastLevelId(e.target.value)}
        >
          <option value="">{t("form.none")}</option>
          {options?.roastLevels.map((o) => (
            <option key={o.id} value={o.id}>
              {optionName(o)}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
        <legend>{t("form.varieties")}</legend>
        {options?.varieties.map((o) => (
          <label key={o.id} className="flex gap-2">
            <input
              type="checkbox"
              checked={varietyIds.includes(o.id)}
              onChange={() => setVarietyIds(toggle(varietyIds, o.id))}
            />
            {optionName(o)}
          </label>
        ))}
      </fieldset>
      <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
        <legend>{t("form.flavors")}</legend>
        {options?.flavors.map((o) => (
          <label key={o.id} className="flex gap-2">
            <input
              type="checkbox"
              checked={flavorIds.includes(o.id)}
              onChange={() => setFlavorIds(toggle(flavorIds, o.id))}
            />
            {optionName(o)}
          </label>
        ))}
      </fieldset>
      <label>
        {t("form.rating")}
        <input
          type="number"
          min={1}
          max={10}
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
      </label>
      <label>
        {t("form.notes")}
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
      </label>
      {error && <p className="text-red-400">{t(`errors.${error}`)}</p>}
      <button
        type="submit"
        className="rounded bg-blue-600 px-4 py-2 hover:bg-blue-500"
      >
        {t("form.submit")}
      </button>
    </form>
  );
}
