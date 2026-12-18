import { experienceGroups, experiences } from "@/data/site";
import { formatPeriod } from "@/lib/formatPeriod";

/** Pengalaman yang tampil di website, dikelompokkan Work lalu Education. Tidak interaktif. */
export function ExperienceList() {
  const groups = experienceGroups
    .map((group) => ({
      ...group,
      entries: experiences.filter((entry) => entry.kind === group.kind && entry.showOnSite),
    }))
    .filter((group) => group.entries.length > 0);

  return (
    <div>
      {groups.map((group) => (
        <div
          key={group.kind}
          className="grid gap-5 border-t border-line pt-[26px] pb-2 desktop:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] desktop:gap-x-8 desktop:gap-y-2"
        >
          <h3 className="text-lg font-medium text-dim">{group.title}</h3>
          <ul>
            {group.entries.map((entry) => (
              <li
                key={`${entry.title}-${entry.place}`}
                className="grid gap-x-6 gap-y-1 pb-[34px] desktop:grid-cols-[minmax(0,1fr)_auto] desktop:items-baseline"
              >
                <h4 className="text-[clamp(22px,3vw,38px)] leading-[1.12] font-medium tracking-[-0.03em]">
                  {entry.title}
                </h4>
                <p className="order-first whitespace-nowrap text-dim desktop:order-none">
                  {formatPeriod(entry.start, entry.end)}
                </p>
                <p className="desktop:col-span-2">{entry.place}</p>
                <p className="max-w-[56ch] text-dim desktop:col-span-2">{entry.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
