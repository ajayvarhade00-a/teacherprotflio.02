import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  careerTimeline,
  educationHistory,
  facultyProfile,
} from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  usePageMeta(
    `About — ${facultyProfile.fullName} | Faculty Portfolio`,
    `Academic biography, educational background, teaching philosophy, and career journey of ${facultyProfile.fullName}.`
  );

  return (
    <div>
      <PageHeader
        eyebrow="About & Biography"
        title="An academic path grounded in rigor, clarity, and mentorship"
        description={`${facultyProfile.designation} in ${facultyProfile.department} at ${facultyProfile.institution} with ${facultyProfile.experienceYears.toLowerCase()} of experience in university teaching and research.`}
      />

      {/* Detailed Biography */}
      <section className="bg-white border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="border border-[#E3E6EC] overflow-hidden bg-[#F7F8FA]">
                <EditorialImage
                  src={facultyProfile.images.portrait}
                  alt={`Portrait of ${facultyProfile.fullName}`}
                  aspectClassName="aspect-[3/4]"
                  objectPositionClass="object-top"
                  fallbackTitle={facultyProfile.fullName}
                />
              </div>
              <dl className="mt-6 border-t border-[#E3E6EC] divide-y divide-[#E3E6EC] text-[13.5px]">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#525C6D]">Designation</dt>
                  <dd className="font-medium text-[#172B4D] text-right">
                    {facultyProfile.designation}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#525C6D]">Department</dt>
                  <dd className="font-medium text-[#172B4D] text-right">
                    {facultyProfile.department}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#525C6D]">Qualification</dt>
                  <dd className="font-medium text-[#172B4D] text-right">
                    {facultyProfile.qualification}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#525C6D]">Experience</dt>
                  <dd className="font-medium text-[#172B4D] text-right tabular-nums">
                    {facultyProfile.experienceYears}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-8 max-w-prose">
              <h2 className="font-serif text-[30px] md:text-[34px] font-semibold text-[#172B4D] mb-6">
                Academic Biography
              </h2>
              <div className="space-y-5 text-[16px] leading-[1.8] text-[#252B36]">
                {facultyProfile.biographyParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#172B4D] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.95] first-letter:mt-1'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-12 border border-[#E3E6EC] overflow-hidden">
                <EditorialImage
                  src={facultyProfile.images.campus}
                  alt="Modern university academic campus building"
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle={facultyProfile.institution}
                />
              </div>
              <p className="mt-2.5 text-[12.5px] font-serif italic text-[#525C6D]">
                Representative campus architecture for {facultyProfile.institution} (demo template image).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Background */}
      <Reveal>
        <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                Academic Credentials
              </p>
              <h2 className="mt-2 font-serif text-[32px] md:text-[36px] font-semibold text-[#172B4D]">
                Educational background
              </h2>
            </div>

            <div className="bg-white border border-[#E3E6EC] divide-y divide-[#E3E6EC]">
              {educationHistory.map((edu) => (
                <div
                  key={edu.degree + edu.period}
                  className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                >
                  <div className="md:col-span-3">
                    <span className="font-mono text-[13px] text-[#8C6A28] tabular-nums">
                      {edu.period}
                    </span>
                    <p className="mt-1 font-serif text-[26px] font-semibold text-[#172B4D]">
                      {edu.degree}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-serif text-[23px] font-semibold text-[#172B4D]">
                      {edu.field}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-[#252B36]">
                      {edu.institution}
                    </p>
                    {edu.thesis && (
                      <p className="mt-3 text-[14.5px] leading-[1.65] text-[#525C6D]">
                        {edu.thesis}
                      </p>
                    )}
                    {edu.honors && (
                      <p className="mt-2 text-[13px] text-[#8C6A28]">
                        {edu.honors}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Teaching Philosophy */}
      <Reveal>
        <section className="bg-white border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center py-8 border-y border-[#E3E6EC]">
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28] mb-4">
                Teaching Philosophy
              </p>
              <blockquote className="font-serif italic text-[24px] md:text-[31px] leading-[1.35] text-[#172B4D]">
                “{facultyProfile.teachingPhilosophyQuote}”
              </blockquote>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {facultyProfile.teachingPhilosophyPillars.map((pillar) => (
                <div key={pillar.number} className="pt-5 border-t border-[#172B4D]/20">
                  <span className="font-mono text-[12.5px] text-[#8C6A28] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-2 font-serif text-[23px] font-semibold text-[#172B4D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#525C6D]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Career Journey Timeline & Interests */}
      <Reveal>
        <section className="bg-[#F7F8FA]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
              <div className="lg:col-span-8">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Career Journey
                </p>
                <h2 className="mt-2 font-serif text-[32px] font-semibold text-[#172B4D] mb-8">
                  Selected academic milestones
                </h2>
                <div className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
                  {careerTimeline.map((item) => (
                    <div
                      key={item.year + item.title}
                      className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                    >
                      <div className="sm:col-span-2">
                        <span className="font-mono text-[14px] font-medium text-[#8C6A28] tabular-nums">
                          {item.year}
                        </span>
                      </div>
                      <div className="sm:col-span-10">
                        <h3 className="font-serif text-[22px] font-semibold text-[#172B4D]">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] font-medium text-[#525C6D] mt-0.5">
                          {item.organization}
                        </p>
                        <p className="mt-2 text-[14.5px] leading-[1.68] text-[#252B36]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Outside the Classroom
                </p>
                <h2 className="mt-2 font-serif text-[28px] font-semibold text-[#172B4D] mb-6">
                  Personal academic interests
                </h2>
                <ul className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
                  {facultyProfile.personalInterests.map((interest) => (
                    <li
                      key={interest}
                      className="py-3.5 text-[14.5px] text-[#252B36]"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    to="/experience"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172B4D] hover:text-[#8C6A28] transition-colors"
                  >
                    <span>Explore full experience</span>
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
