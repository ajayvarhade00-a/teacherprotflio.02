import { useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import {
  courses,
  facultyProfile,
  featuredLectures,
  TeachingResource,
  teachingResources,
} from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

type CourseLevelFilter = 'All' | 'Undergraduate' | 'Graduate' | 'Doctoral Seminar';

export function TeachingPage() {
  usePageMeta(
    `Teaching — ${facultyProfile.fullName} | Faculty Portfolio`,
    `Subjects taught, course modules, teaching methodology, academic resources, and featured lectures by ${facultyProfile.fullName}.`
  );

  const [levelFilter, setLevelFilter] = useState<CourseLevelFilter>('All');
  const [selectedResource, setSelectedResource] =
    useState<TeachingResource | null>(null);

  useEffect(() => {
    if (!selectedResource) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedResource(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedResource]);

  const filteredCourses =
    levelFilter === 'All'
      ? courses
      : courses.filter((c) => c.level === levelFilter);

  return (
    <div>
      <PageHeader
        eyebrow="Instruction & Pedagogy"
        title="Teaching"
        description="Courses designed to build durable mathematical intuition, careful engineering judgment, and thoughtful inquiry across undergraduate, graduate, and doctoral levels."
      />

      {/* Methodology & Seminar Hall Visual */}
      <section className="bg-white border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="border border-[#E3E6EC] overflow-hidden">
                <EditorialImage
                  src={facultyProfile.images.lectureHall}
                  alt="University seminar lecture hall during computer science class"
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle="Graduate Seminar Hall"
                />
              </div>
              <p className="mt-2.5 text-[12.5px] font-serif italic text-[#525C6D]">
                Representative seminar discussion environment (demo image).
              </p>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                Student Learning Approach
              </p>
              <h2 className="mt-2 font-serif text-[32px] md:text-[36px] leading-[1.15] font-semibold text-[#172B4D]">
                Teaching methodology
              </h2>
              <div className="mt-6 space-y-6">
                {facultyProfile.teachingPhilosophyPillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="pt-4 border-t border-[#E3E6EC]"
                  >
                    <h3 className="font-serif text-[22px] font-semibold text-[#172B4D]">
                      <span className="font-mono text-[13px] text-[#8C6A28] mr-2 tabular-nums">
                        {pillar.number}.
                      </span>
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#525C6D]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses & Modules */}
      <Reveal>
        <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Curriculum & Syllabi
                </p>
                <h2 className="mt-2 font-serif text-[32px] md:text-[36px] font-semibold text-[#172B4D]">
                  Subjects & courses taught
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter courses by academic level"
                className="inline-flex flex-wrap items-center p-1 bg-white border border-[#E3E6EC] rounded-md self-start"
              >
                {(
                  [
                    'All',
                    'Undergraduate',
                    'Graduate',
                    'Doctoral Seminar',
                  ] as CourseLevelFilter[]
                ).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={levelFilter === tab}
                    onClick={() => setLevelFilter(tab)}
                    className={`px-3.5 py-1.5 text-[13px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      levelFilter === tab
                        ? 'bg-[#172B4D] text-white'
                        : 'text-[#525C6D] hover:text-[#172B4D]'
                    }`}
                  >
                    {tab === 'All' ? 'All Levels' : tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredCourses.map((course) => (
                <article
                  key={course.code}
                  className="bg-white border border-[#E3E6EC] p-7 md:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#525C6D]">
                      <span className="font-mono font-medium text-[#172B4D]">
                        {course.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8C6A28] font-medium">
                        {course.level}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.semester}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.credits}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[25px] leading-[1.24] font-semibold text-[#172B4D]">
                      {course.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[#525C6D]">
                      {course.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E3E6EC]">
                      <p className="text-[12.5px] font-semibold text-[#172B4D] mb-2">
                        Core Modules
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13.5px] text-[#252B36]">
                        {course.modules.map((mod) => (
                          <li key={mod} className="flex items-start gap-2">
                            <span
                              className="mt-2 w-1.5 h-[1.5px] bg-[#C6A15B] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E3E6EC] text-[13px] text-[#525C6D]">
                    <span className="font-semibold text-[#172B4D]">
                      Key Outcome:{' '}
                    </span>
                    {course.outcomes[0]}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Academic Resources & Featured Lectures */}
      <Reveal>
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
              {/* Resources */}
              <div className="lg:col-span-6">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Courseware
                </p>
                <h2 className="mt-2 font-serif text-[30px] md:text-[32px] font-semibold text-[#172B4D] mb-8">
                  Academic resources
                </h2>
                <div className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
                  {teachingResources.map((res) => (
                    <div key={res.title} className="py-6">
                      <p className="text-[12.5px] text-[#8C6A28] font-medium">
                        {res.category} ·{' '}
                        <span className="font-mono text-[#525C6D]">
                          {res.courseCode}
                        </span>{' '}
                        · <span className="text-[#525C6D]">{res.format}</span>
                      </p>
                      <h3 className="mt-1.5 font-serif text-[22px] font-semibold text-[#172B4D]">
                        {res.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#525C6D]">
                        {res.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedResource(res)}
                        className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#172B4D] hover:text-[#8C6A28] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" strokeWidth={1.6} />
                        <span>Preview outline</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Lectures */}
              <div className="lg:col-span-6">
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Public Speaking
                </p>
                <h2 className="mt-2 font-serif text-[30px] md:text-[32px] font-semibold text-[#172B4D] mb-8">
                  Featured lectures
                </h2>
                <div className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
                  {featuredLectures.map((lecture) => (
                    <article key={lecture.title} className="py-6">
                      <p className="text-[12.5px] text-[#525C6D]">
                        <span className="font-medium text-[#8C6A28]">
                          {lecture.format}
                        </span>{' '}
                        ·{' '}
                        <span className="font-mono tabular-nums">
                          {lecture.year}
                        </span>{' '}
                        · {lecture.audience}
                      </p>
                      <h3 className="mt-1.5 font-serif text-[22px] font-semibold text-[#172B4D]">
                        {lecture.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] font-medium text-[#252B36]">
                        {lecture.event}
                      </p>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#525C6D]">
                        {lecture.summary}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Resource Preview Modal */}
      {selectedResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B4D]/55 backdrop-blur-xs"
          onClick={() => setSelectedResource(null)}
        >
          <div
            className="bg-white border border-[#E3E6EC] max-w-xl w-full p-7 md:p-9 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedResource(null)}
              aria-label="Close resource preview"
              className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center text-[#525C6D] hover:text-[#172B4D] rounded-md hover:bg-[#F7F8FA] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-[12.5px] font-medium text-[#8C6A28]">
              {selectedResource.category} · {selectedResource.courseCode}
            </p>
            <h3
              id="resource-modal-title"
              className="mt-2 pr-8 font-serif text-[27px] leading-[1.2] font-semibold text-[#172B4D]"
            >
              {selectedResource.title}
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.68] text-[#525C6D]">
              {selectedResource.description}
            </p>
            <ul className="mt-5 pt-5 border-t border-[#E3E6EC] space-y-2.5 text-[14.5px] text-[#252B36]">
              {selectedResource.previewNotes.map((note, i) => (
                <li key={note} className="flex items-start gap-3">
                  <span className="font-mono text-[12px] text-[#8C6A28] mt-1 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 pt-5 border-t border-[#E3E6EC] flex items-center justify-between gap-4">
              <span className="text-[12.5px] text-[#525C6D]">
                Replace with PDF URL in facultyData.ts
              </span>
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
