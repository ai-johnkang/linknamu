import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 items-center justify-center rounded-xl border-2 border-emerald-900/80 bg-white px-4 py-3 text-center font-medium text-emerald-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:translate-y-0 dark:border-emerald-100/70 dark:bg-emerald-950 dark:text-emerald-50 dark:hover:bg-emerald-900"
    >
      <span className="truncate">{link.title}</span>
    </a>
  );
}
