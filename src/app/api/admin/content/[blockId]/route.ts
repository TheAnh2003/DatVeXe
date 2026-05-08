import { requireApiAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api";

export async function PATCH(request: Request, { params }: { params: Promise<{ blockId: string }> }) {
  const session = await requireApiAdmin();
  if (!session) {
    return errorResponse("Không có quyền truy cập", 401);
  }
  const { blockId } = await params;
  const body = await request.json();

  const block = await prisma.contentBlock.update({
    where: { id: blockId },
    data: {
      title: body.title,
      subtitle: body.subtitle,
      description: body.description,
      ctaLabel: body.ctaLabel || null,
      ctaHref: body.ctaHref || null
    }
  });

  return successResponse({ block });
}
