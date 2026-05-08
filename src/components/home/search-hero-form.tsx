"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Calendar, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function SearchHeroForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    from: "Hà Nội",
    to: "Thanh Hóa",
    date: "",
    type: "SHARED",
    passengers: "1"
  });

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams({
      from: form.from,
      to: form.to,
      date: form.date,
      type: form.type,
      passengers: form.passengers
    });

    router.push(`/search?${params.toString()}`);
  }

  return (
    <form onSubmit={submitSearch} className="surface-panel premium-ring mt-10 rounded-[32px] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Tìm chuyến ngay</p>
          <p className="mt-1 text-sm text-slate-500">Tối ưu cho khách lẻ, gia đình và khách doanh nghiệp.</p>
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">Xác nhận nhanh trong ngày</div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr,1.1fr,0.9fr,0.9fr,0.7fr,auto]">
        <Input placeholder="Điểm đi" value={form.from} onChange={(event) => setForm((prev) => ({ ...prev, from: event.target.value }))} />
        <Input placeholder="Điểm đến" value={form.to} onChange={(event) => setForm((prev) => ({ ...prev, to: event.target.value }))} />
        <div className="relative">
          <Calendar className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-slate-400" />
          <Input type="date" className="pl-11" value={form.date} onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))} />
        </div>
        <Select value={form.type} onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value }))}>
          <option value="SHARED">Xe ghép</option>
          <option value="PRIVATE">Bao xe</option>
        </Select>
        <div className="relative">
          <Users className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-slate-400" />
          <Input
            min={1}
            max={8}
            type="number"
            className="pl-11"
            value={form.passengers}
            onChange={(event) => setForm((prev) => ({ ...prev, passengers: event.target.value }))}
          />
        </div>
        <Button type="submit" className="w-full">
          <Search className="mr-2 h-4 w-4" />
          Tìm xe
        </Button>
      </div>
    </form>
  );
}
