import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  collaborations,
  facultyProfile,
  researchAreas,
  researchProjects,
} from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

type ProjectFilter = 'All' | 'Ongoing' | 'Completed';

export function ResearchPage() {
  usePageMeta(
    `Research — ${facultyProfile.fullName} | Faculty Portfolio`,
    `Research interests, ongoing and completed sponsored projects, scholarly contributions, and institutional collaborations.`
  );

  const [filter, setFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    filter === 'All'
      ? researchProjects
      : researchProjects.filter((p) => p.status === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Research & Inquiry"
        title="Investigating transparent, reliable, and human-centered computing"
        description="Our research bridges statistical learning theory with empirical systems design to address real-world analytical challenges."
      />

      {/* Research Interests & Lab Overview */}
      <section className="bg-white border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="border border-[#E3E6EC] overflow-hidden">
                <EditorialImage
                  src={facultyProfile.images.researchLab}
                  alt="Computer science and AI research laboratory"
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle="Intelligent Systems Lab"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                Research Focus
              </p>
              <h2 className="mt-2 font-serif text-[32px] md:text-[36px] leading-[1.15] font-semibold text-[#172B4D]">
                Theory-informed engineering for high-stakes decisions
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.72] text-[#525C6D]">
                As machine learning moves from benchmark datasets into civic, clinical, and educational environments, reliability becomes as vital as raw accuracy. My group prioritizes calibrated uncertainty, structured explanations, and reproducible open evaluation.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-[#E3E6EC]">
                <div>
                  <p className="font-serif text-[30px] font-semibold text-[#172B4D] tabular-nums">
                    02
                  </p>
                  <p className="text-[13px] text-[#525C6D]">Active Grants</p>
                </div>
                <div>
                  <p className="font-serif text-[30px] font-semibold text-[#172B4D] tabular-nums">
                    02
                  </p>
                  <p className="text-[13px] text-[#525C6D]">Completed</p>
                </div>
                <div>
                  <p className="font-serif text-[30px] font-semibold text-[#172B4D] tabular-nums">
                    04
                  </p>
                  <p className="text-[13px] text-[#525C6D]">Collaborations</p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Research Areas */}
          <div className="mt-16 pt-12 border-t border-[#E3E6EC]">
            <h2 className="font-serif text-[28px] md:text-[32px] font-semibold text-[#172B4D] mb-10">
              Primary research areas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {researchAreas.map((area) => (
                <div key={area.number} className="pt-5 border-t border-[#172B4D]/20">
                  <span className="font-mono text-[12.5px] text-[#8C6A28] tabular-nums">
                    {area.number}.
                  </span>
                  <h3 className="mt-2 font-serif text-[23px] font-semibold text-[#172B4D]">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#525C6D]">
                    {area.summary}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#E3E6EC] text-[12.5px] text-[#252B36]">
                    {area.topics.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing & Completed Research Projects */}
      <Reveal>
        <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Sponsored & Institutional Work
                </p>
                <h2 className="mt-2 font-serif text-[32px] md:text-[36px] font-semibold text-[#172B4D]">
                  Research projects
                </h2>
              </div>

              {/* Interactive segmented filter tabs */}
              <div
                role="tablist"
                aria-label="Filter research projects by status"
                className="inline-flex items-center p-1 bg-white border border-[#E3E6EC] rounded-md self-start"
              >
                {(['All', 'Ongoing', 'Completed'] as ProjectFilter[]).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={filter === tab}
                    onClick={() => setFilter(tab)}
                    className={`px-4 py-1.5 text-[13px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      filter === tab
                        ? 'bg-[#172B4D] text-white'
                        : 'text-[#525C6D] hover:text-[#172B4D]'
                    }`}
                  >
                    {tab === 'All' ? 'All Projects' : tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#E3E6EC] p-7 md:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#525C6D]">
                      <span
                        className={`font-semibold ${
                          project.status === 'Ongoing' ? 'text-[#8C6A28]' : 'text-[#172B4D]'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-[25px] leading-[1.24] font-semibold text-[#172B4D]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-[13.5px] text-[#525C6D]">
                      {project.fundingAgency} ·{' '}
                      <span className="font-mono text-[12.5px]">{project.grantCode}</span>
                    </p>

                    <p className="mt-4 text-[14.5px] leading-[1.7] text-[#252B36]">
                      {project.summary}
                    </p>

                    <div className="mt-5 pt-5 border-t border-[#E3E6EC]">
                      <p className="text-[12.5px] font-semibold text-[#172B4D] mb-2.5">
                        Key Contributions & Outcomes
                      </p>
                      <ul className="space-y-1.5 text-[13.5px] text-[#525C6D]">
                        {project.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-[1.5px] bg-[#C6A15B] shrink-0" aria-hidden="true" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[#E3E6EC] text-[12.5px] text-[#525C6D]">
                    Collaborators: <span className="text-[#252B36]">{project.collaborators.join(' · ')}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Collaborations */}
      <Reveal>
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Partner Network
                </p>
                <h2 className="mt-2 font-serif text-[32px] font-semibold text-[#172B4D]">
                  Collaborations
                </h2>
              </div>
              <Link
                to="/publications"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#172B4D] hover:text-[#8C6A28] transition-colors"
              >
                <span>Browse related publications</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
              {collaborations.map((col) => (
                <div
                  key={col.partner}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-[22px] font-semibold text-[#172B4D]">
                      {col.partner}
                    </h3>
                  </div>
                  <div className="md:col-span-3">
                    <p className="text-[13.5px] text-[#8C6A28] font-medium">
                      {col.type}
                    </p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-[14.5px] text-[#525C6D]">{col.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
