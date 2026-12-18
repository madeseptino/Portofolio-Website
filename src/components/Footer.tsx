import { cacheLife } from "next/cache";
import { profile } from "@/data/site";
import { isFilled } from "@/lib/isFilled";

const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: profile.github, href: profile.github },
  { label: "LinkedIn", value: profile.linkedin, href: profile.linkedin },
];

/** Next.js meminta nilai yang berubah menurut waktu disimpan dengan "use cache". */
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line">
      <div className="flex min-h-[90px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-[max(16px,4vw)] py-4 max-desktop:text-sm">
        <span className="text-dim">
          © {year} {profile.name}
        </span>
        <ul className="flex gap-3 desktop:gap-6">
          {contacts.map((contact) => (
            <li key={contact.label} className="flex min-h-11 min-w-11 items-center justify-center">
              {isFilled(contact.value) ? (
                <a
                  href={contact.href}
                  className="flex min-h-11 min-w-11 items-center justify-center transition-colors hover:text-gold-light"
                >
                  {contact.label}
                </a>
              ) : (
                <span className="text-dim">{contact.label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
