import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import { profile } from "@/data/profile";

// 메인 페이지: 따뜻한 그라데이션 배경 위에 프로필 + 글래스 링크 카드
export default function Home() {
  return (
    <main className="relative isolate min-h-dvh overflow-hidden bg-linear-to-b from-[#fdf8f1] via-[#fcefe3] to-[#f9dfcc] px-7 py-16 sm:py-24 dark:from-[#1c1714] dark:via-[#211915] dark:to-[#2b1d16]">
      {/* 배경 장식: 은은한 빛 번짐 (글래스 카드가 비쳐 보이도록) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-[28rem] -translate-x-1/2 rounded-full bg-[#ffd9bd]/60 blur-3xl dark:bg-[#7a4a2e]/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-80 rounded-full bg-[#ffc9a8]/40 blur-3xl dark:bg-[#5c3520]/25"
      />

      <div className="mx-auto flex w-full max-w-sm flex-col items-center">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          avatarUrl={profile.avatarUrl}
        />

        <nav aria-label="링크 목록" className="mt-12 w-full">
          <ul className="flex flex-col gap-4">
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
