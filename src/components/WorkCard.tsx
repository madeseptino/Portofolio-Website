import Image from "next/image";
import type { Project } from "@/data/site";
import { isFilled } from "@/lib/isFilled";
import type { CardBox } from "@/lib/workLayout";
import { CharacterCover } from "./CharacterCover";
import { PlusIcon } from "./PlusIcon";
import { TagGroup } from "./Tag";

interface WorkCardProps {
  project: Project;
  /** Posisi hasil hitungan. `null` sebelum lebar layar diketahui, kartu mengikuti grid CSS. */
  box: CardBox | null;
  isOpen: boolean;
  onToggle: () => void;
  detailId: string;
  detailRef: (element: HTMLDivElement | null) => void;
}

/** Gerakan kartu: 0,6 detik dengan kurva dari SPEC. */
const MOVE = "duration-600 ease-move";

export function WorkCard({ project, box, isOpen, onToggle, detailId, detailRef }: WorkCardProps) {
  const links = project.links.filter((link) => isFilled(link.href));
  const hasDescription = isFilled(project.description);
  const hasDetails = hasDescription || project.tech.length > 0 || project.tools.length > 0 || links.length > 0;

  return (
    <article
      className={`overflow-hidden rounded-[14px] border bg-panel transition-[left,top,width,height,border-color] ${MOVE} ${
        box ? "absolute" : ""
      } ${isOpen ? "border-[#5a4f41]" : "border-line hover:border-[#5a4f41]"}`}
      style={box ? { left: box.left, top: box.top, width: box.width, height: box.height } : undefined}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={hasDetails ? detailId : undefined}
        onClick={onToggle}
        className="block w-full text-left focus-visible:-outline-offset-4"
      >
        <span
          className={`block overflow-hidden transition-[height] ${MOVE} ${box ? "" : "aspect-[5/3]"}`}
          style={box ? { height: box.coverHeight } : undefined}
        >
          <ProjectCover project={project} />
        </span>
        <span className="flex h-[88px] items-center justify-between gap-3 px-[22px]">
          <span>
            <span className="block text-[clamp(18px,2.1vw,26px)] leading-[1.2] font-medium tracking-[-0.02em]">
              {project.name}
            </span>
            {isFilled(project.category) && <span className="text-sm text-dim">{project.category}</span>}
          </span>
          <PlusIcon isOpen={isOpen} />
        </span>
      </button>

      {hasDetails && (
        <div
          id={detailId}
          ref={detailRef}
          // Lebar tetap selebar kartu, jadi tingginya bisa diukur sebelum kartu dibuka.
          style={box ? { width: box.width - 2 } : undefined}
          className={`px-[22px] pt-1.5 pb-7 transition-[opacity,visibility] ${box ? "" : "hidden"} ${
            isOpen ? "visible opacity-100 delay-400 duration-400" : "invisible opacity-0 duration-200"
          }`}
        >
          {hasDescription && (
            <p className="mb-7 max-w-[46ch] text-[clamp(18px,2vw,24px)] leading-[1.35]">{project.description}</p>
          )}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-6">
            <TagGroup title="Tech" items={project.tech} />
            <TagGroup title="Tools" items={project.tools} />
            {links.length > 0 && (
              <div>
                <h4 className="mb-2.5 text-sm font-medium text-dim">Links</h4>
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center border-b border-gold transition-colors hover:text-gold-light"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

/** Screenshot atau video proyek. Selama `cover` kosong, pakai sampul karakter. */
function ProjectCover({ project }: { project: Project }) {
  const { cover } = project;
  if (!cover) return <CharacterCover projectId={project.id} />;

  if (cover.type === "video") {
    return (
      <video
        src={cover.src}
        aria-label={cover.alt}
        autoPlay
        muted
        loop
        playsInline
        className="block size-full object-cover"
      />
    );
  }
  return (
    <span className="relative block size-full">
      <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 1240px) 1240px, 100vw" className="object-cover" />
    </span>
  );
}
