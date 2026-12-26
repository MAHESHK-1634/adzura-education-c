import { useMemo, useState } from 'react';
import {
  ArrowRight,
  MessageSquare,
  Phone,
  Search,
  UserCheck,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { DarkHeroShell } from '../components/common/DarkHeroShell';
import { EmptyState } from '../components/common/EmptyState';
import { GmailIcon } from '../components/common/GmailIcon';
import { Reveal } from '../components/common/Reveal';
import { FAQAccordion } from '../components/guide/FAQAccordion';
import { MEDIA_ASSETS } from '../config/media';
import { FAQS } from '../data/faqs';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function FAQs() {
  const companyInfo = useCompanyInfo();
  const faqSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }),
    []
  );

  useDocumentMeta({
    title: 'FAQs',
    description:
      'Clear answers on Engineering (TNEA), MBA, Law, Agriculture, Arts & Science, Paramedical cutoffs, required admission documents, scholarships, and counselling with Adzura Educational Service.',
    canonicalPath: '/faqs',
    jsonLd: faqSchema,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(FAQS.map((item) => item.category).filter(Boolean)));
    return ['All', ...unique];
  }, []);

  const filteredFaqs = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return FAQS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (!term) return true;
      return (
        item.question.toLowerCase().includes(term) ||
        item.answer.toLowerCase().includes(term) ||
        (item.category && item.category.toLowerCase().includes(term))
      );
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      {/* Clean Single-Column Dark Photo Hero */}
      <DarkHeroShell
        imageAsset={MEDIA_ASSETS.studyLibrary}
        leftContent={
          <>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
              FREQUENTLY ASKED QUESTIONS
            </p>

            <h1 className="mt-3 font-heading text-[30px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white">
              Clear Answers.{' '}
              <span className="text-[#F5B942]">Confident Decisions.</span>
            </h1>

            <p className="mt-4 mx-auto max-w-2xl text-[15px] sm:text-lg text-[#E2E8EE] leading-relaxed">
              Practical answers on TNEA engineering cutoffs, required admission documents, campus visits, and scholarship rules.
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
              <a
                href={companyInfo.contacts.primaryPhoneHref}
                className="inline-flex min-h-[48px] items-center justify-center sm:justify-start gap-2 px-2 text-sm font-semibold text-white/95 hover:text-[#F5B942] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
                <span>Call {companyInfo.contacts.primaryPhone}</span>
              </a>
            </div>
          </>
        }
      />

      {/* Main Two-Column FAQ Content */}
      <section id="faq-list" className="py-12 sm:py-16 lg:py-20 bg-ivory scroll-mt-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Sticky Left Support Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5 order-2 lg:order-1">
              <div className="rounded-3xl bg-navy p-6 sm:p-8 text-surface shadow-card space-y-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface/10 text-gold">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                    Need Personal Clarity?
                  </span>
                  <h2 className="mt-1.5 text-xl font-extrabold text-surface">
                    Ask Our Counsellor Directly
                  </h2>
                  <p className="mt-2 text-sm text-footer-text leading-relaxed">
                    Have a specific question about your Class 12 marks or college shortlist? Speak with{' '}
                    <strong className="text-surface">{companyInfo.counsellor.displayName}</strong>.
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-surface/15 text-sm tabular-nums">
                  <a
                    href={companyInfo.contacts.primaryPhoneHref}
                    className="flex items-center gap-2.5 text-surface/90 hover:text-gold transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{companyInfo.contacts.primaryPhone}</span>
                  </a>
                  <a
                    href={companyInfo.contacts.secondaryPhoneHref}
                    className="flex items-center gap-2.5 text-surface/90 hover:text-gold transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{companyInfo.contacts.secondaryPhone}</span>
                  </a>
                  <a
                    href={companyInfo.contacts.emailHref}
                    className="flex min-w-0 items-center gap-2.5 text-surface/90 hover:text-gold transition-colors break-all sm:break-normal"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
                      <GmailIcon className="h-full w-full" />
                    </span>
                    <span className="min-w-0">{companyInfo.contacts.email}</span>
                  </a>
                </div>

                <Button to="/book-counselling" variant="primary" size="md" className="w-full">
                  <MessageSquare className="h-4 w-4 text-gold" aria-hidden="true" />
                  Book Counselling
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5 text-xs sm:text-sm text-slate leading-relaxed shadow-card">
                <strong className="text-navy block mb-1">Important Note</strong>
                Cutoff formulas, reservation criteria, and scholarship eligibility always depend on current official notifications and government rules.
              </div>
            </aside>

            {/* Right Search + Topic Filter + Accordion Column */}
            <div className="lg:col-span-8 order-1 lg:order-2 space-y-5">
              {/* Compact Search & Topic Filter */}
              <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-card space-y-3.5">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
                    aria-hidden="true"
                  />
                  <input
                    id="faq-search"
                    type="text"
                    aria-label="Search frequently asked questions"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions (e.g. TNEA, documents, scholarship)..."
                    className="w-full min-h-[44px] rounded-xl border border-border bg-soft/60 pl-10 pr-4 py-2 text-sm text-navy placeholder:text-slate-light focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                </div>

                <div
                  className="flex items-center gap-1.5 overflow-x-auto pb-1"
                  role="group"
                  aria-label="Filter FAQs by topic"
                >
                  {categories.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-teal text-surface'
                            : 'bg-soft text-slate hover:text-teal hover:bg-teal-soft'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-slate px-1">
                <span>
                  Showing <strong className="text-navy">{filteredFaqs.length}</strong> of{' '}
                  <strong className="text-navy">{FAQS.length}</strong> questions
                </span>
                {(searchQuery || selectedCategory !== 'All') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="text-teal hover:text-navy underline cursor-pointer"
                  >
                    Reset filter
                  </button>
                )}
              </div>

              {filteredFaqs.length > 0 ? (
                <FAQAccordion items={filteredFaqs} />
              ) : (
                <EmptyState
                  title="No Matching Questions Found"
                  description="Try a different keyword or reset the topic filter to browse all frequently asked questions."
                  actionLabel="Show All FAQs"
                  onAction={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                />
              )}
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
