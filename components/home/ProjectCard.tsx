type ProjectCardProps = {
  category: string;
  title: string;
  description: string;
  image: string;
  href: string;
};

export default function ProjectCard({
  category,
  title,
  description,
  image,
  href,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <a href={href} className="block">
        <div className="aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-coral)]">
            {category}
          </p>

          <h3 className="mb-3 text-xl font-bold leading-snug text-[var(--color-text-dark)] sm:text-2xl">
            {title}
          </h3>

          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            {description}
          </p>
        </div>
      </a>
    </article>
  );
}