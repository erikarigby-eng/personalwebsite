type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: Props) {
  return (
    <header className="max-w-2xl">
      {eyebrow ? (
        <p className="text-sm tracking-widest uppercase text-muted">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 font-serif text-2xl leading-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-purple2 to-brand-blue2 sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-7 text-muted">{description}</p>
      ) : null}
    </header>
  );
}

