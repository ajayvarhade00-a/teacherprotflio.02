import { Link } from 'react-router-dom';
import { Download, Mail, ExternalLink } from 'lucide-react';
import { facultyProfile } from '../data/facultyData';

const quickLinks = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/research', label: 'Research' },
  { to: '/publications', label: 'Publications' },
  { to: '/teaching', label: 'Teaching' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

const profiles = [
  { label: 'LinkedIn', href: facultyProfile.socialLinks.linkedin },
  { label: 'Google Scholar', href: facultyProfile.socialLinks.googleScholar },
  { label: 'ORCID', href: facultyProfile.socialLinks.orcid },
  { label: 'ResearchGate', href: facultyProfile.socialLinks.researchGate },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#172B4D] text-white/85 border-t border-[#10203B]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Identity column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-serif text-[26px] font-semibold text-white tracking-[-0.01em]"
            >
              {facultyProfile.fullName}
            </Link>
            <p className="mt-2 text-[14px] text-[#DFC792]">
              {facultyProfile.designation} · {facultyProfile.department}
            </p>
            <p className="mt-3 text-[14px] leading-[1.65] text-white/75 max-w-sm">
              {facultyProfile.institution}
              <br />
              {facultyProfile.office}
            </p>
            <a
              href={`mailto:${facultyProfile.email}`}
              className="mt-4 inline-flex items-center gap-2 text-[14px] text-white hover:text-[#DFC792] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#C6A15B]" strokeWidth={1.6} />
              <span>{facultyProfile.email}</span>
            </a>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-[13px] font-semibold text-white mb-4">
              Portfolio Pages
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Profiles column */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-[13px] font-semibold text-white mb-4">
              Academic Profiles
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#DFC792] transition-colors"
                  >
                    <span>{profile.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-white/65">
          <p>
            © {year} {facultyProfile.fullName} · Editable demo template with placeholder academic records.
          </p>
          <a
            href="/faculty-portfolio-template.zip"
            download="faculty-portfolio-template.zip"
            className="inline-flex items-center gap-1.5 text-[#DFC792] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Download Source Template (.zip)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
