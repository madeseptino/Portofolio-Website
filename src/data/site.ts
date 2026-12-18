/**
 * Satu-satunya sumber isi website.
 * Data yang belum ada ditandai "TODO" (teks) atau komentar TODO (daftar kosong).
 * Sebelum rilis, pencarian TODO di file ini harus kosong.
 */

export interface Profile {
  name: string;
  roles: [string, string];
  summary: string;
  location: string;
  email: string;
  github: string; // alamat lengkap, diawali https://
  linkedin: string; // alamat lengkap, diawali https://
  photo: string; // lokasi file di folder public
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string; // satu kalimat
  cover?: { src: string; alt: string; type: "image" | "video" };
  tech: string[];
  tools: string[];
  links: { label: string; href: string }[];
  period: string; // misalnya "Mar – Jul 2026", untuk CV
}

export interface Service {
  name: string;
  description: string; // satu kalimat
  skills: string[];
  tech: string[];
  tools: string[];
}

export interface Experience {
  kind: "work" | "education";
  title: string;
  place: string;
  start: string;
  end: string | null; // null berarti sekarang
  description: string; // satu kalimat
  showOnSite: boolean; // false: hanya di CV
}

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string; // diisi kalau menu menuju section di halaman utama
}

export const profile: Profile = {
  name: "Septino Budi",
  roles: ["UI/UX Designer", "Fullstack Web Developer"],
  summary: "TODO",
  location: "TODO",
  email: "TODO",
  github: "TODO",
  linkedin: "TODO",
  photo: "TODO",
};

export const navigation: NavItem[] = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Service", href: "/#service", sectionId: "service" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "CV", href: "/cv" },
];

export const contactLink: NavItem = { label: "Get in touch", href: "/contact" };

/** Judul section di halaman utama. Setiap id dipakai oleh menu di atas. */
export const sections = {
  work: { id: "work", title: "Work" },
  service: { id: "service", title: "Service & skill" },
  experience: { id: "experience", title: "Experience" },
};

export const projects: Project[] = [
  {
    id: "nikas-tomorrow",
    name: "Nika's Tomorrow",
    category: "Final-year thesis · Solo · In development",
    description:
      "A 2D pixel-art story game, told through a child named Nika, about the harm caused by online gambling.",
    cover: {
      src: "/work/nikas-tomorrow.png",
      alt: "Nika's Tomorrow school scene in the Godot editor",
      type: "image",
    },
    tech: ["Godot Engine", "GDScript"],
    tools: ["Figma", "Aseprite", "Chiptone"],
    links: [],
    period: "Jul 2026 – now",
  },
  {
    id: "elite-muda",
    name: "Elite Muda Academy System",
    category: "Fullstack web · Team · In progress",
    description:
      "A basketball academy platform for sign-ups, subscription payments, merchandise and court booking, where I built the dashboard from frontend to backend.",
    cover: { src: "/work/elite-muda.png", alt: "Elite Muda Academy landing page", type: "image" },
    tech: ["JavaScript", "React", "Express", "Supabase"],
    tools: ["Figma", "VS Code"],
    links: [{ label: "Live site", href: "https://elitemuda.netlify.app/" }],
    period: "Sep 2026 – now",
  },
  {
    id: "just-do-it",
    name: "Just Do It",
    category: "UI/UX design · Solo",
    description: "A mobile to-do app designed to make adding and tracking tasks fast and easy.",
    cover: { src: "/work/just-do-it.png", alt: "Just Do It mobile app screens", type: "image" },
    tech: [],
    tools: ["Figma"],
    links: [],
    period: "Oct – Nov 2026",
  },
  {
    id: "public-report",
    name: "Public Report",
    category: "Fullstack web · Solo",
    description:
      "A web app where citizens report damaged public facilities by pinning them on a map and choosing a category.",
    cover: { src: "/work/public-report.png", alt: "Public Report map with the report list", type: "image" },
    tech: ["JavaScript", "React", "Node.js", "PostgreSQL"],
    tools: ["VS Code", "pgAdmin"],
    links: [],
    period: "Mar – Jul 2026",
  },
];

export const services: Service[] = [
  {
    name: "Fullstack Web Development",
    description: "I build web apps from the interface down to the database.",
    skills: ["Frontend", "Backend", "Database design"],
    tech: ["JavaScript", "React", "Node.js", "Express", "Tailwind CSS", "PostgreSQL"],
    tools: ["VS Code", "Antigravity", "Git", "Postman"],
  },
  {
    name: "UI/UX Design",
    description: "I turn ideas into clear interfaces that people can use without a manual.",
    skills: ["User research", "System analysis", "Wireframing", "Prototyping", "Design systems"],
    tech: [], // memang kosong, lihat SPEC.md bagian 6
    tools: ["Figma"],
  },
  {
    name: "Graphic Design",
    description: "I create visuals that keep a brand consistent, from jerseys to social media.",
    skills: ["Branding", "Sports apparel design", "Layout", "Social media content"],
    tech: [], // memang kosong, lihat SPEC.md bagian 6
    tools: ["Photoshop", "Illustrator", "Canva", "CorelDRAW"],
  },
];

/** Kelompok di section Experience, dari atas ke bawah. */
export const experienceGroups: { kind: Experience["kind"]; title: string }[] = [
  { kind: "work", title: "Work" },
  { kind: "education", title: "Education" },
];

/** Tiap kelompok (work, education) diurutkan dari yang terbaru. */
export const experiences: Experience[] = [
  {
    kind: "work",
    title: "Freelance Fullstack Web Developer",
    place: "Elite Muda Basketball Academy",
    start: "Sep 2026",
    end: null,
    description:
      "Building the academy's web platform with a fullstack team, where I own the dashboard from frontend to backend.",
    showOnSite: true,
  },
  {
    kind: "work",
    title: "Freelance Graphic Designer",
    place: "Rusta Jersey Apparel",
    start: "Sep 2024",
    end: null,
    description:
      "Design jerseys every week for school and club basketball teams in Denpasar, including Elite Basketball Academy.",
    showOnSite: true,
  },
  {
    kind: "work",
    title: "Inventory Staff",
    place: "Udayana Focus",
    start: "Dec 2023",
    end: "Dec 2024",
    description: "TODO",
    showOnSite: false,
  },
  {
    kind: "education",
    title: "Information Technology",
    place: "Universitas Udayana",
    start: "Aug 2023",
    end: "Aug 2027 (expected)",
    description: "Final-year student building a game as my thesis project.",
    showOnSite: true,
  },
  {
    kind: "education",
    title: "Front-End and Back-End with AI",
    place: "Asah by Dicoding × Accenture",
    start: "Sep 2025",
    end: "Jan 2026",
    description: "Intensive web development program; our team's capstone won Best Capstone Project.",
    showOnSite: true,
  },
];
