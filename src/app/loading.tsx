import { PageShell } from "@/components/layout/page-shell";
import { LoadingCard } from "@/components/ui/loading-card";

export default function Loading() {
  return (
    <PageShell>
      <div className="grid gap-6">
        <LoadingCard />
        <LoadingCard />
        <LoadingCard />
      </div>
    </PageShell>
  );
}
