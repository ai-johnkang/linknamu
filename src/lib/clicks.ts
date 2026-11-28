import { getDb } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// clicks 컬렉션 문서 형태: { _id: 링크 id, count: 클릭 수 }
type ClickDoc = { _id: string; count: number };

const linkIds = profile.links.map((link) => link.id);

export function isKnownLinkId(id: string): boolean {
  return linkIds.includes(id);
}

async function clicksCollection() {
  const db = await getDb();
  return db.collection<ClickDoc>("clicks");
}

// 모든 링크의 클릭 수를 한 번에 가져옵니다. (기록이 없는 링크는 0)
export async function getClickCounts(): Promise<Record<string, number>> {
  const docs = await (await clicksCollection())
    .find({ _id: { $in: linkIds } })
    .toArray();

  const counts: Record<string, number> = Object.fromEntries(
    linkIds.map((id) => [id, 0]),
  );
  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}

// 링크 하나의 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다.
export async function incrementClick(id: string): Promise<number> {
  const doc = await (await clicksCollection()).findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 1;
}
