"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { vehicleTypes } from "@/lib/constants";

export function SearchFilters({
  routes
}: {
  routes: { id: string; origin: string; destination: string }[];
}) {
  const params = useSearchParams();
  const router = useRouter();
  const [filters, setFilters] = useState({
    from: params.get("from") || "",
    to: params.get("to") || "",
    vehicleType: params.get("vehicleType") || "",
    minPrice: params.get("minPrice") || "",
    maxPrice: params.get("maxPrice") || "",
    sort: params.get("sort") || "time_asc"
  });

  function applyFilters() {
    const next = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        next.set(key, value);
      }
    });
    router.push(`/search?${next.toString()}`);
  }

  return (
    <Card className="h-fit">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ocean/10 text-ocean">
          <SlidersHorizontal className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold text-ink">Bộ lọc chuyến</h3>
          <p className="text-sm text-slate-500">Tối ưu cho cả xe ghép và bao xe riêng.</p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <Input placeholder="Điểm đi" value={filters.from} onChange={(event) => setFilters((prev) => ({ ...prev, from: event.target.value }))} />
        <Input placeholder="Điểm đến" value={filters.to} onChange={(event) => setFilters((prev) => ({ ...prev, to: event.target.value }))} />

        <Select value={filters.vehicleType} onChange={(event) => setFilters((prev) => ({ ...prev, vehicleType: event.target.value }))}>
          <option value="">Tất cả loại xe</option>
          {vehicleTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>

        <div className="grid grid-cols-2 gap-3">
          <Input type="number" placeholder="Giá từ" value={filters.minPrice} onChange={(event) => setFilters((prev) => ({ ...prev, minPrice: event.target.value }))} />
          <Input type="number" placeholder="Giá đến" value={filters.maxPrice} onChange={(event) => setFilters((prev) => ({ ...prev, maxPrice: event.target.value }))} />
        </div>

        <Select value={filters.sort} onChange={(event) => setFilters((prev) => ({ ...prev, sort: event.target.value }))}>
          <option value="time_asc">Giờ đi sớm nhất</option>
          <option value="time_desc">Giờ đi muộn nhất</option>
          <option value="price_asc">Giá thấp đến cao</option>
          <option value="price_desc">Giá cao đến thấp</option>
        </Select>

        <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600">
          <p className="font-semibold text-ink">Tuyến gợi ý nhanh</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {routes.slice(0, 5).map((route) => (
              <button
                key={route.id}
                type="button"
                className="rounded-full bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:text-ocean"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    from: route.origin,
                    to: route.destination
                  }))
                }
              >
                {route.origin} → {route.destination}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" className="w-full" onClick={() => router.push("/search")}>
            Xóa bộ lọc
          </Button>
          <Button className="w-full" onClick={applyFilters}>
            Áp dụng
          </Button>
        </div>
      </div>
    </Card>
  );
}
