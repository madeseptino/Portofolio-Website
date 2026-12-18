/** Section di halaman utama: judul besar lalu isinya. */
export function Section({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <section id={id} className="py-[clamp(72px,10vw,140px)]">
      <div className="page-width">
        <h2 className="section-title mb-[clamp(32px,5vw,64px)]">{title}</h2>
        {children}
      </div>
    </section>
  );
}
