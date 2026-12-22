import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  facultyProfile,
  homeStats,
  publications,
  researchAreas,
} from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  usePageMeta(
    `${facultyProfile.fullName} — ${facultyProfile.designation} | Faculty Portfolio`,
    `Academic portfolio of ${facultyProfile.fullName}, ${facultyProfile.designation} of ${facultyProfile.department} at ${facultyProfile.institution}.`
  );

  const featuredPublications = publications.filter((p) => p.featured).slice(0, 3);

  return (
    <div>
      {/* Hero Split */}
      <section className="bg-white border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Typographic Anchor */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                {facultyProfile.designation} · {facultyProfile.department}
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.75rem,5.2vw,4.25rem)] leading-[1.06] font-semibold text-[#172B4D] tracking-[-0.015em]">
                {facultyProfile.fullName}
              </h1>
              <p className="mt-3 text-[16px] font-medium text-[#525C6D]">
                {facultyProfile.institution} · {facultyProfile.qualification}
              </p>
              <p className="mt-6 text-[16px] md:text-[17px] leading-[1.72] text-[#252B36] max-w-xl">
                {facultyProfile.heroSummary}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/publications"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Publications</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-[#172B4D] bg-white border border-[#172B4D]/25 rounded-md hover:border-[#172B4D] hover:bg-[#F7F8FA] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Contact Office</span>
                </Link>
              </div>
            </div>

            {/* Right Editorial Portrait */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 overflow-hidden border border-[#E3E6EC] bg-[#F7F8FA] min-h-[380px]">
                <EditorialImage
                  src={facultyProfile.images.portrait}
                  alt={`Portrait of ${facultyProfile.fullName}, ${facultyProfile.designation}`}
                  aspectClassName="aspect-[3/4] lg:aspect-auto lg:h-full"
                  objectPositionClass="object-top"
                  fallbackTitle={facultyProfile.fullName}
                />
              </div>
              <p className="mt-2.5 text-[12.5px] font-serif italic text-[#525C6D]">
                {facultyProfile.fullName}, {facultyProfile.office} (Demo Portrait)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Academic Statistics Strip */}
      <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 lg:divide-x lg:divide-[#E3E6EC]">
            {homeStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx > 0 ? 'lg:pl-8' : ''}
              >
                <p className="font-serif text-[38px] md:text-[44px] leading-none font-semibold text-[#172B4D] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-[14px] font-semibold text-[#252B36]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#525C6D]">
                  {stat.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Highlights & Visual Showcase */}
      <Reveal>
        <section className="bg-white border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Research Highlights
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.15] font-semibold text-[#172B4D]">
                  Advancing dependable and interpretable computing
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-[#525C6D]">
                  Our group examines how statistical theory and careful systems design yield models that scholars, engineers, and practitioners can interrogate with confidence.
                </p>
                <div className="mt-7">
                  <Link
                    to="/research"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#172B4D] hover:text-[#8C6A28] transition-colors"
                  >
                    <span>View research projects & lab</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="border border-[#E3E6EC] overflow-hidden bg-[#F7F8FA]">
                  <EditorialImage
                    src={facultyProfile.images.researchLab}
                    alt="Modern computer science research laboratory"
                    aspectClassName="aspect-[16/10]"
                    fallbackTitle="Intelligent Systems Laboratory"
                  />
                </div>
                <p className="mt-2.5 text-[12.5px] font-serif italic text-[#525C6D]">
                  Fig. 1 — Collaborative workspace representative of departmental research facilities (demo image).
                </p>
              </div>
            </div>

            {/* Areas of Expertise Index */}
            <div className="mt-16 pt-12 border-t border-[#E3E6EC]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                    Areas of Expertise
                  </p>
                  <h2 className="mt-2 font-serif text-[28px] md:text-[32px] font-semibold text-[#172B4D]">
                    Core scholarly pillars
                  </h2>
                </div>
                <Link
                  to="/about"
                  className="text-[14px] font-medium text-[#525C6D] hover:text-[#172B4D] transition-colors"
                >
                  Read full biography →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                {researchAreas.map((area) => (
                  <div
                    key={area.number}
                    className="pt-5 border-t border-[#172B4D]/20"
                  >
                    <span className="font-mono text-[12.5px] text-[#8C6A28] tabular-nums">
                      {area.number}.
                    </span>
                    <h3 className="mt-2.5 font-serif text-[23px] leading-[1.25] font-semibold text-[#172B4D]">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[#525C6D]">
                      {area.summary}
                    </p>
                    <p className="mt-4 text-[12.5px] text-[#252B36]/80">
                      {area.topics.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Featured Publications */}
      <Reveal>
        <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Selected Scholarship
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2rem,3vw,2.6rem)] font-semibold text-[#172B4D]">
                  Featured publications
                </h2>
              </div>
              <Link
                to="/publications"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#172B4D] hover:text-[#8C6A28] transition-colors whitespace-nowrap shrink-0"
              >
                <span>All {publications.length} demo records</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="bg-white border border-[#E3E6EC] divide-y divide-[#E3E6EC]">
              {featuredPublications.map((pub) => (
                <article
                  key={pub.id}
                  className="p-6 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-6 hover:bg-[#FAFBFD] transition-colors"
                >
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#525C6D]">
                      <span className="font-medium text-[#8C6A28]">{pub.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{pub.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.venue}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-[23px] md:text-[25px] leading-[1.28] font-semibold text-[#172B4D]">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#525C6D]">
                      {pub.authors}
                    </p>
                  </div>
                  <div className="flex md:flex-col md:items-end justify-between gap-3 shrink-0">
                    <Link
                      to="/publications"
                      className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#172B4D] hover:text-[#8C6A28] transition-colors whitespace-nowrap"
                    >
                      <span>View details</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                    </Link>
                    <span className="font-mono text-[12px] text-[#525C6D] tabular-nums">
                      DOI: {pub.doi}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Editorial Collaboration Call-to-Action */}
      <Reveal>
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="border border-[#E3E6EC] overflow-hidden">
                  <EditorialImage
                    src={facultyProfile.images.library}
                    alt="University library reading room"
                    aspectClassName="aspect-[4/3]"
                    fallbackTitle="Academic Library"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-6">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Academic Inquiries
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.15] font-semibold text-[#172B4D]">
                  Open to scholarly collaboration, thesis mentorship, and invited lectures
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#525C6D] max-w-xl">
                  Prospective graduate students, institutional partners, and conference organizers are welcome to reach out regarding upcoming research initiatives, speaking engagements, or syllabus resources.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors whitespace-nowrap"
                  >
                    <span>Send an Inquiry</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                  <Link
                    to="/teaching"
                    className="inline-flex items-center gap-2 px-4 py-3 text-[14px] font-medium text-[#172B4D] hover:text-[#8C6A28] transition-colors whitespace-nowrap"
                  >
                    <span>View Courses & Teaching →</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
