import { ArrowRight, Eye, Target } from 'lucide-react';
import { CounsellorProfile } from '../components/about/CounsellorProfile';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { DarkHeroShell } from '../components/common/DarkHeroShell';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { MEDIA_ASSETS, resolveMediaUrl } from '../config/media';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const OUR_APPROACH = [
  {
    step: '01',
    title: 'Listen to student interests',
    description:
      'Every counselling conversation begins by listening carefully to the student’s subjects of comfort, curiosity, and goals.',
  },
  {
    step: '02',
    title: 'Understand academic performance',
    description:
      'Review Class 12 or degree marks, entrance exam scores, and stream cutoffs realistically across programmes.',
  },
  {
    step: '03',
    title: 'Compare suitable courses and colleges',
    description:
      'Look at curriculum content, campus environment, preferred state or district, and fee factors side by side.',
  },
  {
    step: '04',
    title: 'Explain admission procedures',
    description:
      'Break down counselling rounds, application timelines, and certificate checklists in plain language.',
  },
  {
    step: '05',
    title: 'Support students throughout their admission journey',
    description:
      'Remain reachable for students and parents as they shortlist, visit campuses, and finalise admission.',
  },
];

export function About() {
  const companyInfo = useCompanyInfo();
  const counsellorName = companyInfo.counsellor.displayName;

  useDocumentMeta({
    title: `About Us & Counsellor ${counsellorName}`,
    description: `Learn about Adzura Educational Service (Since 2021), our student-first approach, and Lead Educational Counsellor ${counsellorName} (${companyInfo.contacts.primaryPhone}).`,
    canonicalPath: '/about',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${companyInfo.name}`,
      url: 'https://www.adzuraeducationalservice.in/about',
      mainEntity: {
        '@type': 'Person',
        name: counsellorName,
        jobTitle: 'Lead Educational Counsellor',
        email: companyInfo.contacts.email,
        telephone: [companyInfo.contacts.primaryPhone, companyInfo.contacts.secondaryPhone],
        worksFor: {
          '@type': 'EducationalOrganization',
          name: companyInfo.name,
          url: 'https://www.adzuraeducationalservice.in/',
        },
      },
    },
  });

  const studyUrl = resolveMediaUrl(MEDIA_ASSETS.studyLibrary);

  return (
    <>
      {/* Clean Single-Column Dark Photo Hero */}
      <DarkHeroShell
        imageAsset={MEDIA_ASSETS.aboutCampus}
        leftContent={
          <>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
              ABOUT ADZURA EDUCATIONAL SERVICE
            </p>

            <h1 className="mt-3 font-heading text-[30px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white">
              Clarity-Driven Guidance.{' '}
              <span className="text-[#F5B942]">Built Around Students.</span>
            </h1>

            <p className="mt-4 mx-auto max-w-2xl text-[15px] sm:text-lg text-[#E2E8EE] leading-relaxed">
              Helping Class 12 students and parents navigate courses, colleges, and admission procedures with clarity.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Button
                to="/book-counselling"
                size="lg"
                className="w-full sm:w-auto !bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f]"
              >
                Book Counselling
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="#counsellor"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !border-white/80 !bg-transparent !text-white hover:!bg-white hover:!text-[#0F1F3D] hover:!border-white"
              >
                Meet Our Counsellor
              </Button>
            </div>
          </>
        }
      />

      {/* Alternating Image & Text (#FFFFFF Pure White) */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="overflow-hidden rounded-3xl border border-border bg-soft p-2 shadow-card">
                  <img
                    src={studyUrl}
                    alt={MEDIA_ASSETS.studyLibrary.alt}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-teal">
                  Our Purpose
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                  Helping Students &amp; Parents Navigate Admissions Without Confusion
                </h2>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  {companyInfo.description}
                </p>
                <p className="text-sm sm:text-base text-slate leading-relaxed">
                  We do not make unverified claims or push one-size-fits-all choices. Instead, we help students weigh their academic strengths, compare courses honestly, and verify official requirements.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Asymmetric Mission & Vision Split (#F8FAFC Crisp Alabaster White) */}
      <section className="py-14 sm:py-20 bg-ivory border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch reveal-stagger">
              <article className="lg:col-span-7 rounded-3xl border border-border bg-surface p-6 sm:p-10 shadow-card flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal text-surface">
                    <Target className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold text-navy">
                    Our Mission
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-slate leading-relaxed max-w-xl">
                    To empower Class 12 students and their families with clear, accurate, and accessible guidance on academic streams, engineering cutoffs, fee structures, and admission procedures so every higher education decision is made thoughtfully.
                  </p>
                </div>
                <p className="mt-6 pt-5 border-t border-border text-xs font-semibold uppercase tracking-wider text-teal">
                  Clarity • Personal Attention • Responsible Information
                </p>
              </article>

              <article className="lg:col-span-5 rounded-3xl bg-navy p-6 sm:p-10 text-surface shadow-card flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface/10 text-gold border border-surface/15">
                    <Eye className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold text-surface">
                    Our Vision
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-footer-text leading-relaxed">
                    To be a trusted educational consultancy where students feel heard, parents feel informed, and course or college selections reflect genuine academic fit.
                  </p>
                </div>
                <p className="mt-6 pt-5 border-t border-surface/15 text-xs font-semibold uppercase tracking-wider text-gold">
                  Informed Choices For Every Student
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Approach (#F1F5F9 Mist White) */}
      <section className="py-14 sm:py-20 bg-soft border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Swapped: Heading on Right (Desktop) */}
              <div className="lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Our Approach"
                  title="A Five-Step Method Built Around Listening"
                  description="We follow a clear, transparent sequence with every student and family who consults Adzura Educational Service."
                />
              </div>

              {/* Swapped: 5-Step Card on Left (Desktop) */}
              <div className="lg:col-span-7 order-2 lg:order-1 divide-y divide-white/15 rounded-3xl border border-teal/20 bg-gradient-to-br from-[#076B76] via-[#0A5368] to-[#0F1F3D] px-5 sm:px-8 text-white shadow-card reveal-stagger">
                {OUR_APPROACH.map((item) => (
                  <div key={item.step} className="py-6 flex items-start gap-4 sm:gap-5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 border border-white/20 font-heading text-sm font-extrabold text-[#F5B942] tabular-nums mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-white/85 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Meet Our Counsellor (#FFFFFF Pure White) */}
      <section id="counsellor" className="py-14 sm:py-20 bg-surface scroll-mt-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Meet Our Counsellor"
              title="Dedicated Personal Guidance"
              description="Direct support from an experienced academic professional committed to student clarity."
            />
            <div className="mt-8">
              <CounsellorProfile />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection bgClass="bg-soft" />
    </>
  );
}
