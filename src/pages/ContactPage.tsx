import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Settings2,
} from 'lucide-react';
import { facultyProfile } from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface FormState {
  name: string;
  email: string;
  affiliation: string;
  inquiryType: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  affiliation: '',
  inquiryType: 'Research Collaboration',
  subject: '',
  message: '',
};

export function ContactPage() {
  usePageMeta(
    `Contact — ${facultyProfile.fullName} | Faculty Portfolio`,
    `Official office details, email, academic profiles, contact form, and configurable campus location for ${facultyProfile.fullName}.`
  );

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Configurable campus location preview state
  const [showMapConfig, setShowMapConfig] = useState(false);
  const [campusLabel, setCampusLabel] = useState(
    facultyProfile.mapConfig.campusLabel
  );
  const [addressQuery, setAddressQuery] = useState(
    facultyProfile.mapConfig.addressQuery
  );
  const [coordinates, setCoordinates] = useState(
    `${facultyProfile.mapConfig.latitude}, ${facultyProfile.mapConfig.longitude}`
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 4) {
      next.subject = 'Please add a brief subject line.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please include a short message (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(facultyProfile.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = facultyProfile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    addressQuery || facultyProfile.institution
  )}`;

  const socialProfiles = [
    { label: 'LinkedIn', href: facultyProfile.socialLinks.linkedin },
    { label: 'Google Scholar', href: facultyProfile.socialLinks.googleScholar },
    { label: 'ORCID', href: facultyProfile.socialLinks.orcid },
    { label: 'ResearchGate', href: facultyProfile.socialLinks.researchGate },
    { label: 'GitHub', href: facultyProfile.socialLinks.github },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Office & Correspondence"
        title="Contact"
        description="For research collaborations, student advising, keynote invitations, or syllabus requests, please use the office details below or submit an inquiry."
      />

      {/* Main 2-column contact area */}
      <section className="bg-white border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            {/* Left: Official Contact Details */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="font-serif text-[28px] font-semibold text-[#172B4D] mb-5">
                  Official details
                </h2>
                <dl className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC] text-[14.5px]">
                  <div className="py-4 flex items-start gap-3.5">
                    <Mail
                      className="w-4 h-4 text-[#C6A15B] mt-1 shrink-0"
                      strokeWidth={1.75}
                    />
                    <div className="flex-1 min-w-0">
                      <dt className="text-[12.5px] text-[#525C6D]">
                        Official Email (Demo Placeholder)
                      </dt>
                      <dd className="mt-0.5 flex flex-wrap items-center gap-3">
                        <a
                          href={`mailto:${facultyProfile.email}`}
                          className="font-medium text-[#172B4D] hover:text-[#8C6A28] transition-colors break-all"
                        >
                          {facultyProfile.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 text-[12px] text-[#525C6D] hover:text-[#172B4D] cursor-pointer"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#8C6A28]" />
                              <span className="text-[#8C6A28]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Phone
                      className="w-4 h-4 text-[#C6A15B] mt-1 shrink-0"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="text-[12.5px] text-[#525C6D]">
                        Office Telephone (Placeholder)
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#172B4D] tabular-nums">
                        {facultyProfile.phone}
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <MapPin
                      className="w-4 h-4 text-[#C6A15B] mt-1 shrink-0"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="text-[12.5px] text-[#525C6D]">
                        Department & Office Address
                      </dt>
                      <dd className="mt-0.5 text-[#252B36] leading-[1.6]">
                        {facultyProfile.addressLines.map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 p-5 bg-[#F7F8FA] border border-[#E3E6EC] text-[13.5px]">
                  <p className="font-semibold text-[#172B4D]">Office Hours</p>
                  <p className="mt-1 text-[#525C6D]">
                    {facultyProfile.officeHours}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-[26px] font-semibold text-[#172B4D] mb-4">
                  Research & social profiles
                </h2>
                <ul className="border-t border-[#E3E6EC] divide-y divide-[#E3E6EC]">
                  {socialProfiles.map((profile) => (
                    <li key={profile.label}>
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-3.5 flex items-center justify-between text-[14.5px] font-medium text-[#252B36] hover:text-[#172B4D] transition-colors"
                      >
                        <span>{profile.label}</span>
                        <ExternalLink
                          className="w-4 h-4 text-[#C6A15B]"
                          strokeWidth={1.6}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Validated Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#F7F8FA] border border-[#E3E6EC] p-7 md:p-10">
                <h2 className="font-serif text-[30px] font-semibold text-[#172B4D]">
                  Send a message
                </h2>
                <p className="mt-2 text-[14.5px] text-[#525C6D]">
                  This demo form validates all fields locally. Connect it to Formspree, EmailJS, or your institutional API when deploying.
                </p>

                {submitted ? (
                  <div className="mt-8 bg-white border border-[#E3E6EC] p-8">
                    <p className="text-[13px] font-semibold text-[#8C6A28]">
                      Demo Submission Confirmed
                    </p>
                    <h3 className="mt-2 font-serif text-[28px] font-semibold text-[#172B4D]">
                      Thank you, {form.name}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#525C6D]">
                      Your inquiry regarding <strong>{form.subject}</strong> has been validated in this demo interface. In production, it will be delivered directly to {facultyProfile.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialForm);
                        setErrors({});
                        setSubmitted(false);
                      }}
                      className="mt-6 px-5 py-2.5 text-[14px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-semibold text-[#172B4D] mb-1.5"
                        >
                          Full Name <span className="text-[#8C6A28]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name)
                              setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Dr. / Prof. / Your Name"
                          aria-invalid={Boolean(errors.name)}
                          className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#E3E6EC] rounded-md text-[#252B36] focus:border-[#172B4D] focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            role="alert"
                            className="mt-1.5 text-[12.5px] text-red-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-semibold text-[#172B4D] mb-1.5"
                        >
                          Email Address <span className="text-[#8C6A28]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email)
                              setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="name@university.edu"
                          aria-invalid={Boolean(errors.email)}
                          className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#E3E6EC] rounded-md text-[#252B36] focus:border-[#172B4D] focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1.5 text-[12.5px] text-red-700"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-affiliation"
                          className="block text-[13px] font-semibold text-[#172B4D] mb-1.5"
                        >
                          Institution / Organization
                        </label>
                        <input
                          id="contact-affiliation"
                          type="text"
                          value={form.affiliation}
                          onChange={(e) =>
                            setForm({ ...form, affiliation: e.target.value })
                          }
                          placeholder="Optional"
                          className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#E3E6EC] rounded-md text-[#252B36] focus:border-[#172B4D] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-type"
                          className="block text-[13px] font-semibold text-[#172B4D] mb-1.5"
                        >
                          Inquiry Type
                        </label>
                        <select
                          id="contact-type"
                          value={form.inquiryType}
                          onChange={(e) =>
                            setForm({ ...form, inquiryType: e.target.value })
                          }
                          className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#E3E6EC] rounded-md text-[#252B36] focus:border-[#172B4D] focus:outline-none cursor-pointer"
                        >
                          <option>Research Collaboration</option>
                          <option>Student / Thesis Advising</option>
                          <option>Keynote / Invited Lecture</option>
                          <option>Coursework & Syllabus</option>
                          <option>General Academic Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-[13px] font-semibold text-[#172B4D] mb-1.5"
                      >
                        Subject <span className="text-[#8C6A28]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => {
                          setForm({ ...form, subject: e.target.value });
                          if (errors.subject)
                            setErrors({ ...errors, subject: undefined });
                        }}
                        placeholder="Brief topic of your message"
                        aria-invalid={Boolean(errors.subject)}
                        className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#E3E6EC] rounded-md text-[#252B36] focus:border-[#172B4D] focus:outline-none"
                      />
                      {errors.subject && (
                        <p
                          role="alert"
                          className="mt-1.5 text-[12.5px] text-red-700"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-semibold text-[#172B4D] mb-1.5"
                      >
                        Message <span className="text-[#8C6A28]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message)
                            setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Share details regarding your inquiry, timeline, or proposed topic..."
                        aria-invalid={Boolean(errors.message)}
                        className="w-full p-3.5 text-[14px] bg-white border border-[#E3E6EC] rounded-md text-[#252B36] focus:border-[#172B4D] focus:outline-none resize-y"
                      />
                      {errors.message && (
                        <p
                          role="alert"
                          className="mt-1.5 text-[12.5px] text-red-700"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="px-7 py-3 text-[14px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors cursor-pointer"
                      >
                        Submit Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Configurable Campus Location Section (no API key required) */}
      <Reveal>
        <section className="bg-[#F7F8FA]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-22">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#8C6A28]">
                  Campus Location
                </p>
                <h2 className="mt-2 font-serif text-[32px] font-semibold text-[#172B4D]">
                  Find the department
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowMapConfig((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[#172B4D] bg-white border border-[#E3E6EC] rounded-md hover:border-[#172B4D] transition-colors cursor-pointer self-start"
              >
                <Settings2 className="w-4 h-4 text-[#C6A15B]" strokeWidth={1.75} />
                <span>{showMapConfig ? 'Hide Location Editor' : 'Configure Location'}</span>
              </button>
            </div>

            {showMapConfig && (
              <div className="mb-6 bg-white border border-[#E3E6EC] p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="cfg-label"
                    className="block text-[12.5px] font-semibold text-[#172B4D] mb-1.5"
                  >
                    Campus Label
                  </label>
                  <input
                    id="cfg-label"
                    type="text"
                    value={campusLabel}
                    onChange={(e) => setCampusLabel(e.target.value)}
                    className="w-full h-10 px-3 text-[13.5px] bg-[#F7F8FA] border border-[#E3E6EC] rounded-md focus:bg-white focus:border-[#172B4D] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cfg-query"
                    className="block text-[12.5px] font-semibold text-[#172B4D] mb-1.5"
                  >
                    Google Maps Search Query
                  </label>
                  <input
                    id="cfg-query"
                    type="text"
                    value={addressQuery}
                    onChange={(e) => setAddressQuery(e.target.value)}
                    placeholder="e.g., MIT Cambridge MA"
                    className="w-full h-10 px-3 text-[13.5px] bg-[#F7F8FA] border border-[#E3E6EC] rounded-md focus:bg-white focus:border-[#172B4D] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cfg-coords"
                    className="block text-[12.5px] font-semibold text-[#172B4D] mb-1.5"
                  >
                    Display Coordinates
                  </label>
                  <input
                    id="cfg-coords"
                    type="text"
                    value={coordinates}
                    onChange={(e) => setCoordinates(e.target.value)}
                    className="w-full h-10 px-3 text-[13.5px] font-mono bg-[#F7F8FA] border border-[#E3E6EC] rounded-md focus:bg-white focus:border-[#172B4D] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className="bg-white border border-[#E3E6EC] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative">
                <EditorialImage
                  src={facultyProfile.images.campus}
                  alt={campusLabel}
                  aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                  fallbackTitle={campusLabel}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/80 via-[#172B4D]/20 to-transparent flex items-end p-6 md:p-8">
                  <div className="text-white">
                    <p className="font-serif text-[24px] font-semibold leading-tight">
                      {campusLabel}
                    </p>
                    <p className="mt-1 font-mono text-[12.5px] text-[#DFC792] tabular-nums">
                      {coordinates}
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 p-7 md:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-[12.5px] font-medium text-[#8C6A28]">
                    Directions & Map Link
                  </p>
                  <h3 className="mt-2 font-serif text-[25px] font-semibold text-[#172B4D]">
                    {facultyProfile.office}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#525C6D]">
                    {facultyProfile.mapConfig.buildingNote}
                  </p>
                  <p className="mt-4 text-[13.5px] text-[#252B36]">
                    Configured Query: <span className="font-medium">{addressQuery}</span>
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E3E6EC] space-y-3">
                  <a
                    href={mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-4 h-4" strokeWidth={1.6} />
                  </a>
                  <p className="text-[12px] text-[#525C6D] text-center">
                    Update default campus address in <code className="font-mono">src/data/facultyData.ts</code>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
