import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Scale,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { AdmissionTimeline } from '../components/home/AdmissionTimeline';
import { HeroSection } from '../components/home/HeroSection';
import { ServiceCard } from '../components/home/ServiceCard';
import { MEDIA_ASSETS, resolveMediaUrl } from '../config/media';
import { SERVICES } from '../data/services';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const INTRO_HIGHLIGHTS = [
  {
    icon: Users,
    title: 'Student & Parent Alignment',
  },
  {
    icon: Scale,
    title: 'Objective Comparisons',
  },
  {
    icon: BookOpenCheck,
    title: 'Transparent Guidance',
  },
];

export function Home() {
  const companyInfo = useCompanyInfo();
  useDocumentMeta({
    title: 'College Admission Guidance & Counsellor Vijay, M.Sc., B.Ed.',
    description:
      'Adzura Educational Service (Since 2021), led by Educational Counsellor Vijay, M.Sc., B.Ed. (+91 91599 40109 / +91 97904 60109), guides students across Engineering (TNEA), MBA, Law, Agriculture, Arts & Science, and Paramedical admissions.',
    canonicalPath: '/',
  });

  const studyImageUrl = resolveMediaUrl(MEDIA_ASSETS.studyLibrary);

  return (
    <>
      {/* 1. Split Editorial Hero (#FAFAF8 Warm White) */}
      <HeroSection />

      {/* 2. Editorial Introduction (#FFFFFF Pure White) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-surface border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="overflow-hidden rounded-3xl border border-border bg-soft p-2 shadow-card">
                  <img
                    src={studyImageUrl}
                    alt={MEDIA_ASSETS.studyLibrary.alt}
                    className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <SectionHeading
                  eyebrow="Introduction"
                  title="Thoughtful Admission Planning Across Every Stream"
                  description={companyInfo.description}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 reveal-stagger">
                  {INTRO_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-3 sm:block rounded-2xl border border-border bg-soft p-3.5 sm:p-5"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="sm:mt-3 font-heading text-sm font-bold text-navy leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-1">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-navy transition-colors group"
                  >
                    Read More About Our Approach
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Services — Bento Grid (#F1F5F9 Mist White) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-soft border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <SectionHeading
                eyebrow="Our Services"
                title="Comprehensive Admission Support Across All Streams"
                description="Dedicated counselling across Engineering (TNEA), MBA & Management, Law, Agriculture, Arts & Science, and Paramedical admissions."
              />
              <Button to="/colleges" variant="outline" size="md">
                Explore All Streams
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 reveal-stagger">
              <ServiceCard
                service={SERVICES[0]}
                index={0}
                variant="navy-feature"
                className="md:col-span-2 lg:col-span-6"
              />
              <ServiceCard
                service={SERVICES[1]}
                index={1}
                className="lg:col-span-3"
              />
              <ServiceCard
                service={SERVICES[2]}
                index={2}
                className="lg:col-span-3"
              />
              <ServiceCard
                service={SERVICES[3]}
                index={3}
                className="lg:col-span-3"
              />
              <ServiceCard
                service={SERVICES[4]}
                index={4}
                className="lg:col-span-3"
              />
              <ServiceCard
                service={SERVICES[5]}
                index={5}
                className="md:col-span-2 lg:col-span-6"
              />
            </div>

            {/* Additional Core Support Services Strip */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SERVICES.slice(6).map((support) => (
                <Link
                  key={support.id}
                  to={support.to || '/book-counselling'}
                  className="group rounded-2xl border border-border bg-surface p-4 shadow-2xs hover:border-teal/40 hover:shadow-card transition-all flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h3 className="font-heading text-sm font-bold text-navy group-hover:text-teal transition-colors">
                      {support.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate line-clamp-1">
                      {support.ctaLabel}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-teal shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Five-Step Admission Journey (#FFFFFF Pure White) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-surface border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <SectionHeading
                  eyebrow="Admission Journey"
                  title="Five Clear Steps From Marks to Admission"
                  description="A calm, structured progression built to keep students and parents informed at every decision point."
                />

                <div className="rounded-3xl bg-navy p-6 sm:p-7 text-surface shadow-card space-y-5">
                  <ul className="space-y-3 text-sm text-surface/95 font-medium">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                      <span>Personalised academic &amp; cutoff assessment</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                      <span>Side-by-side course, fee &amp; scholarship review</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                      <span>Guided document &amp; admission checklist</span>
                    </li>
                  </ul>

                  <div className="pt-2 border-t border-surface/15 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                    <Button
                      to="/book-counselling"
                      size="md"
                      className="!bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f] font-bold"
                    >
                      Start Your Journey
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      to="/cutoff-calculator"
                      variant="outline"
                      size="md"
                      className="!border-surface/35 !bg-surface/10 !text-surface hover:!bg-surface hover:!text-navy"
                    >
                      Calculate Cutoff
                    </Button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <AdmissionTimeline />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Multi-Stream Cutoff & Eligibility Calculator Promotion (#172B4D Midnight Navy) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-navy text-surface relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-teal/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <SectionHeading
                  light
                  eyebrow="Multi-Stream Cutoff Calculator"
                  title="Calculate Your Cutoff & Eligibility Across Streams."
                  description="Estimate Engineering (TNEA), Agriculture (TNAU), Paramedical, Arts & Science, and 5-Year Law scores in seconds — and connect with our team for MBA & PGDM guidance."
                />
                <ul className="space-y-2.5 text-sm text-footer-text pt-1">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>5 built-in calculators: Engineering, Agriculture, Arts &amp; Science, Law &amp; Paramedical</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>Subject-wise mark validation &amp; instant stream shortlisting guidance</span>
                  </li>
                </ul>
                <div className="pt-2">
                  <Button to="/cutoff-calculator" variant="primary" size="lg">
                    <Calculator className="h-4 w-4 text-gold" aria-hidden="true" />
                    Open Cutoff Calculator
                  </Button>
                </div>
              </div>

              {/* Sample Visual Multi-Stream Preview Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-surface/15 bg-navy-light/70 p-5 sm:p-8 shadow-2xl backdrop-blur-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-wider text-footer-text">
                    <span>Supported Calculators</span>
                    <span className="rounded-full bg-teal px-2.5 py-0.5 font-semibold text-surface">
                      5 Streams
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['Engineering', 'Agriculture', 'Arts & Science', 'Law', 'Paramedical'].map(
                      (tab) => (
                        <span
                          key={tab}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                            tab === 'Engineering'
                              ? 'bg-[#F5B942] text-[#0F1F3D]'
                              : 'bg-navy/80 border border-surface/15 text-surface/90'
                          }`}
                        >
                          {tab}
                        </span>
                      )
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center tabular-nums">
                    <div className="rounded-xl bg-navy/80 border border-surface/10 p-2.5 sm:p-3">
                      <span className="block text-[11px] text-footer-text">Core 1</span>
                      <span className="mt-1 block font-heading text-lg sm:text-xl font-bold text-surface">
                        96
                      </span>
                    </div>
                    <div className="rounded-xl bg-navy/80 border border-surface/10 p-2.5 sm:p-3">
                      <span className="block text-[11px] text-footer-text">Core 2</span>
                      <span className="mt-1 block font-heading text-lg sm:text-xl font-bold text-surface">
                        92
                      </span>
                    </div>
                    <div className="rounded-xl bg-navy/80 border border-surface/10 p-2.5 sm:p-3">
                      <span className="block text-[11px] text-footer-text">Core 3</span>
                      <span className="mt-1 block font-heading text-lg sm:text-xl font-bold text-surface">
                        88
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-navy p-4 sm:p-5 border border-surface/15">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                        Estimated Score
                      </span>
                      <span className="font-heading text-3xl sm:text-4xl font-extrabold text-surface tabular-nums">
                        186 <span className="text-base font-medium text-footer-text">/ 200</span>
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full rounded-full bg-surface/15 overflow-hidden">
                      <div className="h-full w-[93%] rounded-full bg-gradient-to-r from-teal to-gold" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Final CTA */}
      <CTASection
        bgClass="bg-soft"
        primaryLabel="Book Counselling"
        secondaryLabel="Contact Adzura"
      />
    </>
  );
}
