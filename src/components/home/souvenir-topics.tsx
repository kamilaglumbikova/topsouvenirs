import Link from "next/link";
import { siteInfo, type SouvenirTopic } from "@/config/site";

// "Gustav Klimt" → "GK", "Karlštejn" → "K"
const initials = (label: string) =>
  label
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// Štítky s místy a motivy suvenýrů; každý vede na vyhledávání
export function SouvenirTopics({
  title = "Suvenýry podle místa a motivu",
  topics = siteInfo.souvenirTopics,
  className,
}: {
  title?: string;
  topics?: SouvenirTopic[];
  className?: string;
}) {
  if (!topics.length) return null;

  return (
    <section className={className}>
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <ul className="flex flex-wrap gap-2.5">
        {topics.map((topic) => (
          <li key={topic.label}>
            <Link
              href={`/search?q=${encodeURIComponent(topic.query)}`}
              className="flex items-center gap-2.5 rounded-full border py-1.5 pr-4 pl-1.5 font-semibold transition-colors hover:border-brand/35 hover:bg-soft"
            >
              <span
                aria-hidden
                className="grid size-8.5 shrink-0 place-items-center rounded-full text-[13px] text-white"
                style={{ backgroundColor: topic.color }}
              >
                {initials(topic.label)}
              </span>
              {topic.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
