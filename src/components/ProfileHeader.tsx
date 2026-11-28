import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  avatarUrl: string;
};

export default function ProfileHeader({ name, bio, avatarUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 와이어프레임: 화면 폭의 절반 이상을 차지하는 큰 원형 프로필 사진 */}
      <div className="relative aspect-square w-3/4 max-w-72 overflow-hidden rounded-full border-2 border-emerald-900/80 bg-emerald-100 shadow-md dark:border-emerald-100/80 dark:bg-emerald-900">
        <Image
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          fill
          sizes="(max-width: 640px) 75vw, 288px"
          className="object-cover"
          unoptimized={avatarUrl.endsWith(".svg")}
          priority
        />
      </div>
      <h1 className="mt-10 text-lg font-semibold text-emerald-950 dark:text-emerald-50">
        {name}
      </h1>
      <p className="mt-3 text-base text-emerald-900/80 dark:text-emerald-100/80">
        {bio}
      </p>
    </header>
  );
}
