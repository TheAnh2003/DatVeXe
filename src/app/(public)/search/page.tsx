import { prisma } from "@/lib/prisma";
import { searchTrips } from "@/lib/services/trip-service";
import { PageShell } from "@/components/layout/page-shell";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeader } from "@/components/ui/section-header";
import { TripCard } from "@/components/search/trip-card";
import { PaginationLinks } from "@/components/search/pagination-links";
import { SearchFilters } from "@/components/search/search-filters";

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [result, routes] = await Promise.all([searchTrips(params), prisma.route.findMany({ orderBy: { origin: "asc" } })]);

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Tìm kiếm chuyến"
        title="Xe ghép và bao xe theo tuyến liên tỉnh"
        description="Lọc theo điểm đi, điểm đến, loại xe, khoảng giá và ưu tiên lịch trình phù hợp để đưa người dùng tới booking nhanh hơn."
      />

      <div className="mt-6 grid gap-4 rounded-[28px] bg-white/80 p-5 shadow-soft md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Kết quả hiện tại</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{result.total} chuyến phù hợp</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Trang</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {result.page}/{result.totalPages}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Tuyến nổi bật</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{routes.length} tuyến mẫu</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[320px,1fr]">
        <SearchFilters routes={routes} />
        <div className="space-y-6">
          {result.items.length ? (
            result.items.map((trip) => <TripCard key={trip.id} trip={trip} />)
          ) : (
            <EmptyState description="Không tìm thấy chuyến phù hợp với bộ lọc hiện tại." />
          )}
          <PaginationLinks page={result.page} totalPages={result.totalPages} />
        </div>
      </div>
    </PageShell>
  );
}
