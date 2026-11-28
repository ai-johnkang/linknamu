import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import { profile } from "@/data/profile";

// 와이어프레임(wireframe.png) 기준 메인 페이지
// - 상단: 원형 프로필 사진 + 이름 + 한 줄 소개
// - 하단: 링크 카드(GitHub, LinkedIn, Blog) 세로 배치
export default function Home() {
  return (
    <main className="min-h-dvh bg-linear-to-b from-emerald-50 to-lime-50 px-6 py-14 dark:from-emerald-950 dark:to-stone-950 sm:py-20">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          avatarUrl={profile.avatarUrl}
        />

        <nav aria-label="링크 목록" className="mt-12 w-full max-w-xs">
          <ul className="flex flex-col gap-6">
            {profile.links.map((link) => (
              <li key={link.id}>
                <LinkCard link={link} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
