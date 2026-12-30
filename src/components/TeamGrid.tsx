import { ImagePlaceholder } from "@/components/ui";
import type { TeamMember } from "@/lib/team";

const placeholders = Array.from({ length: 8 }, (_, i) => ({ id: String(i), name: "Full name", role: "Job title or department", photo: null, photoAlt: "", linkedin: null }));

/** Team member cards. Shows placeholders until members are added in CMS → Team. */
export function TeamGrid({ members, limit }: { members: TeamMember[]; limit?: number }) {
  const list = (members.length ? members : placeholders).slice(0, limit);
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {list.map((m) => (
        <li key={m.id} className="flex flex-col gap-3">
          {m.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={m.photo} alt={m.photoAlt} loading="lazy" className="aspect-[4/5] w-full rounded-[var(--radius-card)] bg-surface object-cover" />
          ) : (
            <ImagePlaceholder label="Headshot" className="aspect-[4/5] w-full" />
          )}
          <div>
            <p className="font-semibold">{m.name}</p>
            {m.role && <p className="text-sm text-muted">{m.role}</p>}
          </div>
          {m.linkedin ? (
            <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="w-fit text-sm font-medium text-brand-blue hover:underline">
              LinkedIn<span className="sr-only"> profile of {m.name}</span>
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
