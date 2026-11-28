type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="mono-label mb-4 font-semibold text-violet-brand">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
        {title} {accent && <span className="text-violet-brand">{accent}</span>}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </div>
  );
}
