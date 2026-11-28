import { incrementClick, isKnownLinkId } from "@/lib/clicks";

// POST /api/clicks/github → 클릭 수 +1, { id, count } 반환
export async function POST(
  _request: Request,
  ctx: RouteContext<"/api/clicks/[id]">,
) {
  const { id } = await ctx.params;

  // 프로필에 있는 링크만 집계 (임의의 id로 데이터가 쌓이는 것을 방지)
  if (!isKnownLinkId(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  try {
    const count = await incrementClick(id);
    return Response.json({ id, count });
  } catch (error) {
    console.error(`[clicks] 클릭 수 증가 실패 (${id}):`, error);
    return Response.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
