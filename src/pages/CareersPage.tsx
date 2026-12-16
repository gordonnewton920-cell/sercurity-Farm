import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, FileText, Upload, X } from 'lucide-react';
import { CAREER_OPENINGS, COMPANY_PROFILE } from '../data/securityData';

interface ApplicationFormState {
  fullName: string;
  email: string;
  phone: string;
  roleTitle: string;
  experienceYears: string;
  licenceStatus: string;
  coverNote: string;
}

interface ApplicationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  cvFile?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_CV_BYTES = 10 * 1024 * 1024;

export function CareersPage() {
  const formSectionRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ApplicationFormState>({
    fullName: '',
    email: '',
    phone: '',
    roleTitle: CAREER_OPENINGS[0].title,
    experienceYears: '1–3 years',
    licenceStatus: 'Valid Security Licence Held',
    coverNote: '',
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [submittedApp, setSubmittedApp] = useState<{
    applicant: ApplicationFormState;
    fileName: string;
    referenceId: string;
  } | null>(null);

  const selectRoleAndScroll = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, roleTitle }));
    setSubmittedApp(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;

    const allowedExtensions = ['.pdf', '.doc', '.docx'];
    const lowerName = file.name.toLowerCase();
    const validType = allowedExtensions.some((ext) => lowerName.endsWith(ext));

    if (!validType) {
      setErrors((prev) => ({
        ...prev,
        cvFile: 'Please upload a PDF, DOC, or DOCX file.',
      }));
      return;
    }

    if (file.size > MAX_CV_BYTES) {
      setErrors((prev) => ({
        ...prev,
        cvFile: 'File exceeds the 10 MB limit. Please upload a smaller CV file.',
      }));
      return;
    }

    setCvFile(file);
    setErrors((prev) => ({ ...prev, cvFile: undefined }));
  };

  const validate = (): ApplicationErrors => {
    const nextErrors: ApplicationErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a contact telephone number.';
    }
    if (!cvFile) {
      nextErrors.cvFile = 'Please attach your CV (PDF, DOC, or DOCX).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const referenceId = `APP-${Math.floor(100000 + Math.random() * 900000)}`;
    setErrors({});
    setSubmittedApp({
      applicant: { ...form },
      fileName: cvFile ? cvFile.name : '',
      referenceId,
    });
  };

  const handleReset = () => {
    setSubmittedApp(null);
    setCvFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setForm({
      fullName: '',
      email: '',
      phone: '',
      roleTitle: CAREER_OPENINGS[0].title,
      experienceYears: '1–3 years',
      licenceStatus: 'Valid Security Licence Held',
      coverNote: '',
    });
  };

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="bg-[#070B14] text-white py-16 lg:py-20 border-b border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-semibold text-[#D4AF37] mb-3">Careers &amp; Recruitment</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Build a Career in Professional Private Security
          </h1>
          <p className="mt-5 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            We recruit dependable, well-presented security officers, supervisors, control room operators, and close protection specialists. All applicants undergo structured vetting and background verification.
          </p>
        </div>
      </section>

      {/* Current Opportunities */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#9A7409] mb-2">Role Categories</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B]">
              Current Operational Roles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAREER_OPENINGS.map((role) => (
              <article
                key={role.id}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 lg:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#475569]">
                    <span>{role.department}</span>
                    <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
                    <span>{role.type}</span>
                    <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
                    <span>{role.location}</span>
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0B132B]">{role.title}</h3>
                  <p className="text-sm leading-[1.6] text-[#475569]">{role.summary}</p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => selectRoleAndScroll(role.title)}
                    className="px-4 py-2 text-xs font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors cursor-pointer"
                  >
                    Apply for This Role
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Application & CV Upload Form */}
      <section ref={formSectionRef} className="py-16 lg:py-24 bg-[#F8FAFC] scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold text-[#9A7409]">Applicant Submission</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B]">
              Submit Your Application &amp; CV
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-[#475569]">
              Complete the candidate form and attach your current CV. Our recruitment desk reviews every application and schedules interviews with qualified candidates directly.
            </p>
            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-5 space-y-2 text-xs text-[#475569]">
              <p className="font-semibold text-[#0B132B]">Recruitment Enquiries</p>
              <p>{COMPANY_PROFILE.careersEmailPlaceholder}</p>
              <p className="font-mono text-[#0B132B]">{COMPANY_PROFILE.phonePlaceholder}</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 lg:p-8">
            {submittedApp ? (
              <div className="py-4 space-y-5" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#9A7409] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B132B]">
                      Application &amp; CV Submitted
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      Thank you, {submittedApp.applicant.fullName}. Your application for{' '}
                      <span className="font-semibold text-[#0B132B]">
                        {submittedApp.applicant.roleTitle}
                      </span>{' '}
                      has been logged under reference{' '}
                      <span className="font-mono font-medium text-[#0B132B]">
                        {submittedApp.referenceId}
                      </span>.
                    </p>
                  </div>
                </div>

                <dl className="border-t border-b border-[#E2E8F0] py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="text-[#475569]">Applicant Email</dt>
                    <dd className="font-medium text-[#0B132B] mt-0.5">{submittedApp.applicant.email}</dd>
                  </div>
                  <div>
                    <dt className="text-[#475569]">Attached CV</dt>
                    <dd className="font-mono font-medium text-[#0B132B] mt-0.5 truncate">
                      {submittedApp.fileName}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 text-sm font-semibold text-[#0B132B] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="career-name" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Jordan Taylor"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] focus:outline-2 focus:outline-[#0B132B] ${
                        errors.fullName ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="career-email" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="applicant@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] focus:outline-2 focus:outline-[#0B132B] ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="career-phone" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                      Telephone Number *
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+44 7000 000000"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] focus:outline-2 focus:outline-[#0B132B] ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="career-role" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                      Position Applied For
                    </label>
                    <select
                      id="career-role"
                      value={form.roleTitle}
                      onChange={(e) => setForm((prev) => ({ ...prev, roleTitle: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B] focus:outline-2 focus:outline-[#0B132B]"
                    >
                      {CAREER_OPENINGS.map((role) => (
                        <option key={role.id} value={role.title}>
                          {role.title}
                        </option>
                      ))}
                      <option value="General / Speculative Security Application">
                        General / Speculative Security Application
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="career-exp" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                      Industry Experience
                    </label>
                    <select
                      id="career-exp"
                      value={form.experienceYears}
                      onChange={(e) => setForm((prev) => ({ ...prev, experienceYears: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B] focus:outline-2 focus:outline-[#0B132B]"
                    >
                      <option value="Under 1 year">Under 1 year</option>
                      <option value="1–3 years">1–3 years</option>
                      <option value="3–5 years">3–5 years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="career-licence" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                      Security Licence Status
                    </label>
                    <select
                      id="career-licence"
                      value={form.licenceStatus}
                      onChange={(e) => setForm((prev) => ({ ...prev, licenceStatus: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B] focus:outline-2 focus:outline-[#0B132B]"
                    >
                      <option value="Valid Security Licence Held">Valid Security Licence Held</option>
                      <option value="Licence Renewal / Application Pending">Licence Renewal / Application Pending</option>
                      <option value="Applying for Training / Non-Licensed Role">Applying for Training / Non-Licensed Role</option>
                    </select>
                  </div>
                </div>

                {/* CV Upload Field */}
                <div>
                  <label htmlFor="career-cv" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                    Upload CV / Resume (PDF, DOC, DOCX — Max 10 MB) *
                  </label>
                  <input
                    ref={fileInputRef}
                    id="career-cv"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="sr-only"
                  />

                  {cvFile ? (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#F8FAFC] border border-[#0B132B] rounded-lg text-sm">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-[#9A7409] shrink-0" aria-hidden="true" />
                        <span className="font-medium text-[#0B132B] truncate">{cvFile.name}</span>
                        <span className="font-mono text-xs text-[#475569] shrink-0">
                          ({(cvFile.size / 1024).toFixed(0)} KB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCvFile(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        aria-label="Remove uploaded CV"
                        className="p-1 text-[#475569] hover:text-[#B91C1C] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className={`w-full flex flex-col items-center justify-center gap-2 px-4 py-6 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-dashed rounded-lg transition-colors cursor-pointer ${
                        errors.cvFile ? 'border-[#B91C1C]' : 'border-[#94A3B8]'
                      }`}
                    >
                      <Upload className="w-5 h-5 text-[#9A7409]" aria-hidden="true" />
                      <span className="text-sm font-medium text-[#0B132B]">
                        Click to Select Your CV File
                      </span>
                      <span className="text-xs text-[#475569]">
                        Accepted formats: PDF, DOC, DOCX up to 10 MB
                      </span>
                    </button>
                  )}

                  {errors.cvFile && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.cvFile}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="career-note" className="block text-xs font-semibold text-[#0B132B] mb-1.5">
                    Availability &amp; Brief Summary
                  </label>
                  <textarea
                    id="career-note"
                    rows={3}
                    value={form.coverNote}
                    onChange={(e) => setForm((prev) => ({ ...prev, coverNote: e.target.value }))}
                    placeholder="Share your shift availability, relevant site experience, or certifications."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B] focus:outline-2 focus:outline-[#0B132B]"
                  />
                </div>

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
