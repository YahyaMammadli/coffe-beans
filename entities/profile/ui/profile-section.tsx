export function ProfileSection({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-white/20 p-6">
      <h2 className="font-playfair text-2xl">{title}</h2>
      {description && <p className="mt-1 text-sm text-white/60">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}
