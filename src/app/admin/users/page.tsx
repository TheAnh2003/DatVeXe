import { prisma } from "@/lib/prisma";
import { roleLabelMap } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";
import { AdminShell } from "@/components/admin/admin-shell";
import { UserRoleForm } from "@/components/admin/admin-forms";
import { DataTable } from "@/components/ui/data-table";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <AdminShell>
      <div className="space-y-5">
        <h1 className="font-display text-4xl font-semibold text-ink">Quản lý người dùng</h1>
        <DataTable headers={["Họ tên", "Email", "Điện thoại", "Ngày tạo", "Role"]}>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-5 py-4 font-medium text-ink">{user.fullName}</td>
              <td className="px-5 py-4 text-slate-600">{user.email}</td>
              <td className="px-5 py-4 text-slate-600">{user.phone}</td>
              <td className="px-5 py-4 text-slate-600">{formatDateTime(user.createdAt)}</td>
              <td className="px-5 py-4">
                {user.role === "DRIVER" ? (
                  <span className="rounded-full bg-ocean/10 px-3 py-2 text-xs font-medium text-ocean">
                    {roleLabelMap[user.role]}
                  </span>
                ) : (
                  <UserRoleForm userId={user.id} role={user.role} />
                )}
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </AdminShell>
  );
}
