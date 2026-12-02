import { Link } from "react-router";

export type RecordSummary = {
  id: number;
  name: string;
  drankOn: string;
  rating: number | null;
};

type Props = {
  record: RecordSummary;
};

export function RecordCard({ record }: Props) {
  return (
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
  );
}
