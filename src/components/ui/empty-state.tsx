import { SearchX } from "lucide-react";

export function EmptyState({
  title = "Chưa có dữ liệu phù hợp",
  description = "Hãy thử điều chỉnh bộ lọc hoặc quay lại sau."
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="glass-panel rounded-[28px] border border-dashed border-slate-300 p-10 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
        <SearchX className="h-6 w-6 text-slate-500" />
      </div>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </div>
  );
}
