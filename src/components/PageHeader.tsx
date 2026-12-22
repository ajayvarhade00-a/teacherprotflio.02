interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-white border-b border-[#E3E6EC]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28] mb-3">
          {eyebrow}
        </p>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-semibold text-[#172B4D] max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-[16px] leading-[1.7] text-[#525C6D] max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
