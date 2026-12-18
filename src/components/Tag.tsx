/** Satu label kecil berbingkai, misalnya nama tech atau tools. */
export function Tag({ children }: { children: React.ReactNode }) {
  return <li className="rounded-full border border-[#453d33] px-3 py-1 text-sm">{children}</li>;
}

/** Judul kecil dan deretan tag. Kalau daftarnya kosong, tidak ditampilkan. */
export function TagGroup({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="mb-2.5 text-sm font-medium text-dim">{title}</h4>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Tag key={item}>{item}</Tag>
        ))}
      </ul>
    </div>
  );
}
