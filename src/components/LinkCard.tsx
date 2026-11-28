import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex h-14 items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-16 text-center text-[15px] font-semibold text-stone-700 shadow-[0_6px_24px_-10px_rgba(160,82,40,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_10px_28px_-10px_rgba(160,82,40,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:shadow-[0_6px_24px_-10px_rgba(0,0,0,0.5)] dark:hover:bg-white/10"
    >
      <span className="truncate">{link.title}</span>
      {/* 클릭 수: 제목은 가운데 그대로 두고 오른쪽 끝에 작게 표시 */}
      <span className="absolute right-5 text-xs font-medium tabular-nums text-stone-400 dark:text-stone-500">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
