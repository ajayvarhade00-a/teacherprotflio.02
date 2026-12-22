import { useEffect, useState } from 'react';
import { Award, X } from 'lucide-react';
import {
  awards,
  CertificationItem,
  certifications,
  facultyProfile,
  memberships,
  workshops,
} from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

type WorkshopRoleFilter =
  | 'All'
  | 'Organizer'
  | 'Keynote Speaker'
  | 'Resource Person'
  | 'Participant';

export function AchievementsPage() {
  usePageMeta(
    `Achievements — ${facultyProfile.fullName} | Faculty Portfolio`,
    `Awards, recognitions, certifications, professional memberships, workshops, and conferences for ${facultyProfile.fullName}.`
  );

  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [workshopRole, setWorkshopRole] = useState<WorkshopRoleFilter>('All');

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const filteredWorkshops =
    workshopRole === 'All'
      ? workshops
      : workshops.filter((w) => w.role === workshopRole);

  return (
    <div>
      <PageHeader
        eyebrow="Honors & Credentials"
        title="Achievements"
        description="Representative academic recognitions, faculty development certifications, memberships, and workshop contributions. All entries are clearly marked demo placeholders."
      />

      {/* Awards & Recognitions */}
      <section className="bg-white border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
              Honors
            </p>
            <h2 className="mt-2 font-serif text-[32px] md:text-[36px] font-semibold text-[#172B4D]">
              Awards & recognitions
            </h2>
          </div>

          <div className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
            {awards.map((item) => (
              <div
                key={item.title}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-2">
                  <span className="font-mono text-[14px] font-medium text-[#8C6A28] tabular-nums">
                    {item.year}
                  </span>
                  <p className="mt-1 text-[12.5px] text-[#525C6D]">
                    {item.category}
                  </p>
                </div>
                <div className="md:col-span-10">
                  <h3 className="font-serif text-[25px] leading-[1.24] font-semibold text-[#172B4D]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14.5px] font-medium text-[#252B36]">
                    {item.issuer}
                  </p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#525C6D] max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Cards */}
      <Reveal>
        <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                Continuing Education
              </p>
              <h2 className="mt-2 font-serif text-[32px] md:text-[36px] font-semibold text-[#172B4D]">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="text-left bg-white border border-[#E3E6EC] hover:border-[#C6A15B] transition-colors p-7 md:p-8 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#E3E6EC] pb-4">
                      <span className="text-[12.5px] font-medium text-[#8C6A28]">
                        {cert.focus}
                      </span>
                      <span className="font-mono text-[13px] text-[#525C6D] tabular-nums">
                        {cert.year}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-[23px] leading-[1.26] font-semibold text-[#172B4D] group-hover:text-[#10203B]">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-[14px] font-medium text-[#252B36]">
                      {cert.issuer}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#525C6D]">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E3E6EC] flex items-center justify-between gap-3 text-[12.5px]">
                    <span className="font-mono text-[#525C6D]">
                      ID: {cert.credentialId}
                    </span>
                    <span className="font-semibold text-[#172B4D] group-hover:text-[#8C6A28] transition-colors whitespace-nowrap">
                      View certificate →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Memberships & Workshops */}
      <Reveal>
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            {/* Memberships */}
            <div>
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                Societies
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-semibold text-[#172B4D] mb-8">
                Professional memberships
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {memberships.map((mem) => (
                  <div
                    key={mem.organization}
                    className="pt-5 border-t border-[#172B4D]/20"
                  >
                    <p className="font-mono text-[12.5px] text-[#8C6A28] tabular-nums">
                      {mem.period}
                    </p>
                    <h3 className="mt-2 font-serif text-[22px] font-semibold text-[#172B4D]">
                      {mem.organization}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-medium text-[#252B36]">
                      {mem.grade}
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#525C6D]">
                      {mem.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshops & Conferences */}
            <div className="mt-20 pt-16 border-t border-[#E3E6EC]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                  <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                    Scholarly Exchange
                  </p>
                  <h2 className="mt-2 font-serif text-[32px] font-semibold text-[#172B4D]">
                    Workshops & conferences
                  </h2>
                </div>
                <div
                  role="tablist"
                  aria-label="Filter workshops by role"
                  className="inline-flex flex-wrap items-center p-1 bg-[#F7F8FA] border border-[#E3E6EC] rounded-md self-start"
                >
                  {(
                    [
                      'All',
                      'Organizer',
                      'Keynote Speaker',
                      'Resource Person',
                      'Participant',
                    ] as WorkshopRoleFilter[]
                  ).map((role) => (
                    <button
                      key={role}
                      role="tab"
                      type="button"
                      aria-selected={workshopRole === role}
                      onClick={() => setWorkshopRole(role)}
                      className={`px-3 py-1.5 text-[12.5px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        workshopRole === role
                          ? 'bg-[#172B4D] text-white'
                          : 'text-[#525C6D] hover:text-[#172B4D]'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto border border-[#E3E6EC]">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead className="bg-[#F7F8FA] border-b border-[#E3E6EC] text-[12.5px] font-semibold text-[#172B4D]">
                    <tr>
                      <th className="py-3.5 px-5 whitespace-nowrap">Year</th>
                      <th className="py-3.5 px-5">Program Title</th>
                      <th className="py-3.5 px-5">Organizer</th>
                      <th className="py-3.5 px-5 whitespace-nowrap">Role</th>
                      <th className="py-3.5 px-5 whitespace-nowrap">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E6EC] bg-white">
                    {filteredWorkshops.map((wk) => (
                      <tr key={wk.title} className="hover:bg-[#FAFBFD]">
                        <td className="py-4 px-5 font-mono text-[13px] text-[#8C6A28] tabular-nums whitespace-nowrap">
                          {wk.year}
                        </td>
                        <td className="py-4 px-5 font-medium text-[#172B4D]">
                          {wk.title}
                        </td>
                        <td className="py-4 px-5 text-[#525C6D]">
                          {wk.organizer}
                        </td>
                        <td className="py-4 px-5 text-[#252B36] whitespace-nowrap">
                          {wk.role}
                        </td>
                        <td className="py-4 px-5 text-[#525C6D] whitespace-nowrap">
                          {wk.location}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Elegant Certificate Preview Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B4D]/60 backdrop-blur-xs"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white max-w-2xl w-full p-3 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border border-[#C6A15B] p-8 md:p-12 text-center relative">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-[#525C6D] hover:text-[#172B4D] rounded-md hover:bg-[#F7F8FA] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <Award
                className="w-9 h-9 mx-auto text-[#C6A15B] mb-4"
                strokeWidth={1.4}
              />
              <p className="text-[12.5px] font-medium tracking-[0.08em] text-[#8C6A28]">
                Demo Certificate Preview
              </p>
              <h3
                id="certificate-modal-title"
                className="mt-4 font-serif text-[28px] md:text-[32px] leading-[1.2] font-semibold text-[#172B4D]"
              >
                {selectedCert.title}
              </h3>
              <p className="mt-4 text-[14px] text-[#525C6D]">
                Awarded to
              </p>
              <p className="mt-1 font-serif italic text-[24px] text-[#252B36]">
                {facultyProfile.fullName}
              </p>
              <p className="mt-4 text-[14.5px] text-[#525C6D] max-w-md mx-auto leading-[1.65]">
                {selectedCert.summary}
              </p>
              <div className="mt-8 pt-6 border-t border-[#E3E6EC] flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#525C6D]">
                <span>Issued by {selectedCert.issuer}</span>
                <span className="font-mono tabular-nums">
                  {selectedCert.year} · {selectedCert.credentialId}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
