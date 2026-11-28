import { getClickCounts } from "@/lib/clicks";

// GET /api/clicks → { counts: { github: 42, ... } }
export async function GET() {
  try {
    const counts = await getClickCounts();
    return Response.json({ counts });
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패:", error);
    return Response.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}
