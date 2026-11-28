import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  avatarUrl: string;
};

export default function ProfileHeader({ name, bio, avatarUrl }: Props) {
  return (
    <header className="flex w-full flex-col items-center text-center">
      {/* 원형 프로필 사진: 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="relative size-32 overflow-hidden rounded-full bg-white shadow-[0_18px_40px_-12px_rgba(160,82,40,0.35),0_4px_10px_-4px_rgba(160,82,40,0.18)] ring-4 ring-white/90 sm:size-36 dark:bg-stone-800 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] dark:ring-white/10">
        <Image
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          fill
          sizes="(min-width: 640px) 144px, 128px"
          className="object-cover"
          unoptimized={avatarUrl.endsWith(".svg")}
          priority
        />
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight text-stone-800 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
