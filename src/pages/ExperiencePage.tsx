import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  administrativeResponsibilities,
  experienceList,
  facultyProfile,
  partnerInstitutions,
} from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function ExperiencePage() {
  usePageMeta(
    `Experience — ${facultyProfile.fullName} | Faculty Portfolio`,
    `Academic appointments, prior teaching positions, institutional affiliations, and leadership responsibilities of ${facultyProfile.fullName}.`
  );

  const currentPosition = experienceList.find((item) => item.current);

  return (
    <div>
      <PageHeader
        eyebrow="Academic Experience"
        title="Teaching appointments, research fellowships, and faculty service"
        description={`Over ${facultyProfile.experienceYears.toLowerCase()} across undergraduate instruction, postgraduate supervision, and academic committee leadership.`}
      />

      {/* Current Position Spotlight */}
      {currentPosition && (
        <section className="bg-white border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
            <div className="bg-[#172B4D] text-white p-8 md:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#DFC792]">
                  Current Academic Position · {currentPosition.period}
                </p>
                <span className="font-mono text-[13px] text-white/75 tabular-nums">
                  {facultyProfile.experienceYears} Total Experience
                </span>
              </div>
              <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <h2 className="font-serif text-[34px] md:text-[38px] leading-[1.12] font-semibold text-white">
                    {currentPosition.role}
                  </h2>
                  <p className="mt-3 text-[16px] text-[#DFC792]">
                    {currentPosition.institution}
                  </p>
                  <p className="mt-1 text-[14px] text-white/75">
                    {currentPosition.department} · {currentPosition.location}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[16px] leading-[1.7] text-white/90">
                    {currentPosition.summary}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[14px] text-white/80">
                    {currentPosition.responsibilities.map((resp) => (
                      <li key={resp} className="pt-2.5 border-t border-white/15">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Professional Timeline */}
      <Reveal>
        <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                Appointment History
              </p>
              <h2 className="mt-2 font-serif text-[32px] md:text-[36px] font-semibold text-[#172B4D]">
                Professional timeline
              </h2>
            </div>

            <div className="bg-white border border-[#E3E6EC] divide-y divide-[#E3E6EC]">
              {experienceList.map((exp) => (
                <article
                  key={`${exp.role}-${exp.period}`}
                  className="p-6 md:p-9 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
                >
                  <div className="md:col-span-3">
                    <p className="font-mono text-[13.5px] font-medium text-[#8C6A28] tabular-nums">
                      {exp.period}
                    </p>
                    <p className="mt-1 text-[13px] text-[#525C6D]">
                      {exp.location}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-serif text-[26px] leading-[1.2] font-semibold text-[#172B4D]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-[#252B36]">
                      {exp.institution} · <span className="text-[#525C6D] font-normal">{exp.department}</span>
                    </p>
                    <p className="mt-3.5 text-[15px] leading-[1.7] text-[#525C6D]">
                      {exp.summary}
                    </p>
                    <ul className="mt-5 space-y-2 text-[14px] text-[#252B36]">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-[1.5px] bg-[#C6A15B] shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Academic Responsibilities & Institutions */}
      <Reveal>
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Governance & Service
                </p>
                <h2 className="mt-2 font-serif text-[32px] font-semibold text-[#172B4D] mb-8">
                  Academic responsibilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {administrativeResponsibilities.map((item) => (
                    <div key={item.title} className="pt-5 border-t border-[#E3E6EC]">
                      <p className="text-[12.5px] text-[#8C6A28] font-medium">
                        {item.scope} · <span className="font-mono tabular-nums">{item.period}</span>
                      </p>
                      <h3 className="mt-2 font-serif text-[22px] font-semibold text-[#172B4D]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.68] text-[#525C6D]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Affiliations
                </p>
                <h2 className="mt-2 font-serif text-[28px] font-semibold text-[#172B4D] mb-6">
                  Institutions worked with
                </h2>
                <ul className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
                  {partnerInstitutions.map((inst) => (
                    <li
                      key={inst}
                      className="py-4 text-[15px] text-[#252B36]"
                    >
                      {inst}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    to="/research"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172B4D] hover:text-[#8C6A28] transition-colors"
                  >
                    <span>Explore research portfolio</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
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
