import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Phone,
  UserCheck,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { DarkHeroShell } from '../components/common/DarkHeroShell';
import { GmailIcon } from '../components/common/GmailIcon';
import { Reveal } from '../components/common/Reveal';
import { FacebookIcon, InstagramIcon } from '../components/common/SocialIcons';
import { ContactForm } from '../components/forms/ContactForm';
import { MEDIA_ASSETS } from '../config/media';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Contact() {
  const companyInfo = useCompanyInfo();
  const counsellorName = companyInfo.counsellor.displayName;
  const primaryPhone = companyInfo.contacts.primaryPhone;
  const secondaryPhone = companyInfo.contacts.secondaryPhone;
  const email = companyInfo.contacts.email;
  const instagramUrl =
    companyInfo.socials?.instagramUrl ||
    'https://www.instagram.com/adzura_educational_service/';
  const facebookUrl =
    companyInfo.socials?.facebookUrl ||
    'https://www.facebook.com/p/Adzura-Educational-service-61585235592854/';

  useDocumentMeta({
    title: `Contact Us | Counsellor ${counsellorName}`,
    description: `Connect directly with Lead Educational Counsellor ${counsellorName} at Adzura Educational Service (Since 2021). Call ${primaryPhone} or ${secondaryPhone}, WhatsApp, or email ${email}.`,
    canonicalPath: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: `Contact ${companyInfo.name}`,
      url: 'https://www.adzuraeducationalservice.in/contact',
      mainEntity: {
        '@type': 'Person',
        name: counsellorName,
        jobTitle: 'Lead Educational Counsellor',
        email,
        telephone: [primaryPhone, secondaryPhone],
        worksFor: {
          '@type': 'EducationalOrganization',
          name: companyInfo.name,
          url: 'https://www.adzuraeducationalservice.in/',
        },
      },
    },
  });

  return (
    <>
      {/* Clean Single-Column Dark Photo Hero */}
      <DarkHeroShell
        imageAsset={MEDIA_ASSETS.heroCampus}
        leftContent={
          <>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
              CONTACT ADZURA EDUCATIONAL SERVICE
            </p>

            <h1 className="mt-3 font-heading text-[30px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white">
              Let&apos;s Connect.{' '}
              <span className="text-[#F5B942]">Shape Your Future.</span>
            </h1>

            <p className="mt-4 mx-auto max-w-2xl text-[15px] sm:text-lg text-[#E2E8EE] leading-relaxed">
              Speak directly with Vijay, M.Sc., B.Ed. for personalised guidance on courses, cutoffs, colleges, and admission steps.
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
                href="#contact-form"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !border-white/80 !bg-transparent !text-white hover:!bg-white hover:!text-[#0F1F3D] hover:!border-white"
              >
                Send a Message
              </Button>
            </div>
          </>
        }
      />

      {/* Three Immediate Access Contact Cards (#FFFFFF Pure White) */}
      <section className="bg-surface py-12 sm:py-16 border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 reveal-stagger">
            {/* Call Us */}
            <article className="rounded-3xl border border-border bg-ivory p-6 sm:p-7 shadow-card hover:bg-surface hover:shadow-card-hover transition-all flex flex-col justify-between">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-soft text-teal">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-heading text-xl font-extrabold text-navy">
                  Call Us
                </h2>
                <p className="mt-2 text-sm text-slate leading-relaxed">
                  Speak directly with our counsellor regarding Engineering, MBA, Law, Agriculture, Arts &amp; Science, and Paramedical admissions.
                </p>
                <div className="mt-4 space-y-2 text-sm font-bold tabular-nums">
                  <a
                    href={companyInfo.contacts.primaryPhoneHref}
                    className="block text-navy hover:text-teal transition-colors"
                  >
                    {companyInfo.contacts.primaryPhone}
                  </a>
                  <a
                    href={companyInfo.contacts.secondaryPhoneHref}
                    className="block text-navy hover:text-teal transition-colors"
                  >
                    {companyInfo.contacts.secondaryPhone}
                  </a>
                </div>
              </div>
              <div className="mt-6">
                <Button
                  href={companyInfo.contacts.primaryPhoneHref}
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  Call Primary Number
                </Button>
              </div>
            </article>

            {/* Email Us */}
            <article className="rounded-3xl border border-border bg-ivory p-6 sm:p-7 shadow-card hover:bg-surface hover:shadow-card-hover transition-all flex flex-col justify-between">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-border shadow-xs">
                  <GmailIcon className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-heading text-xl font-extrabold text-navy">
                  Email Us
                </h2>
                <p className="mt-2 text-sm text-slate leading-relaxed">
                  Send your academic queries, course questions, or admission guidance requests by email.
                </p>
                <a
                  href={companyInfo.contacts.emailHref}
                  className="mt-4 block text-sm font-bold text-teal hover:text-navy hover:underline break-all sm:break-normal transition-colors"
                >
                  {companyInfo.contacts.email}
                </a>
              </div>
              <div className="mt-6">
                <Button
                  href={companyInfo.contacts.emailHref}
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  Send Email
                </Button>
              </div>
            </article>

            {/* Talk to Our Counsellor */}
            <article className="rounded-3xl bg-navy p-6 sm:p-7 text-surface shadow-card flex flex-col justify-between">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface/10 text-gold">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-heading text-xl font-extrabold text-surface">
                  Talk to Our Counsellor
                </h2>
                <p className="mt-2 text-sm text-surface">
                  Contact Person: <strong>{companyInfo.counsellor.displayName}</strong>
                </p>
                <p className="mt-2 text-sm text-footer-text leading-relaxed">
                  Prefer a planned discussion? Submit your preferred date, stream, and questions online.
                </p>
              </div>
              <div className="mt-6">
                <Button
                  to="/book-counselling"
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4 text-gold" aria-hidden="true" />
                  Book Counselling
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Form & Confirmed Company Summary (#F1F5F9 Mist White) */}
      <section id="contact-form" className="py-12 sm:py-16 lg:py-20 bg-soft scroll-mt-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-6 rounded-full bg-teal" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-teal">
                    Confirmed Details
                  </span>
                </div>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-navy">
                  {companyInfo.name}
                </h2>
                <p className="mt-3 font-tamil text-base sm:text-[17px] font-semibold text-slate leading-relaxed">
                  {companyInfo.taglineTamil ||
                    'நீங்க வந்த இடம் சரியான இடம் — இனிமேல் உங்கள் வளர்ச்சியை Adzura பார்த்துக்கும்.'}
                </p>
              </div>

              {/* Elevated Midnight Navy Counsellor Card */}
              <div className="rounded-3xl bg-navy p-6 text-surface shadow-card space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-surface/15">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface/10 text-gold">
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-gold">
                      Contact Person
                    </span>
                    <span className="font-heading text-lg font-extrabold text-surface">
                      {companyInfo.counsellor.displayName}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm tabular-nums">
                  <a
                    href={companyInfo.contacts.primaryPhoneHref}
                    className="flex items-center gap-3 rounded-xl bg-navy-light/60 border border-surface/10 px-3.5 py-2.5 text-surface hover:border-gold/50 hover:text-gold transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span className="font-semibold">{companyInfo.contacts.primaryPhone}</span>
                  </a>

                  <a
                    href={companyInfo.contacts.secondaryPhoneHref}
                    className="flex items-center gap-3 rounded-xl bg-navy-light/60 border border-surface/10 px-3.5 py-2.5 text-surface hover:border-gold/50 hover:text-gold transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span className="font-semibold">{companyInfo.contacts.secondaryPhone}</span>
                  </a>

                  <a
                    href={companyInfo.contacts.emailHref}
                    className="flex min-w-0 items-center gap-3 rounded-xl bg-navy-light/60 border border-surface/10 px-3.5 py-2.5 text-xs sm:text-sm text-surface hover:border-gold/50 hover:text-gold transition-colors break-all sm:break-normal"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
                      <GmailIcon className="h-full w-full" />
                    </span>
                    <span className="min-w-0 font-semibold">{companyInfo.contacts.email}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl bg-navy-light/60 border border-surface/10 px-3 py-2.5 text-xs sm:text-sm font-semibold text-surface hover:border-gold/50 hover:text-gold transition-colors"
                    >
                      <InstagramIcon className="h-5 w-5 shrink-0" />
                      <span>Instagram</span>
                    </a>
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl bg-navy-light/60 border border-surface/10 px-3 py-2.5 text-xs sm:text-sm font-semibold text-surface hover:border-gold/50 hover:text-gold transition-colors"
                    >
                      <FacebookIcon className="h-5 w-5 shrink-0" />
                      <span>Facebook</span>
                    </a>
                  </div>
                </div>

                <ul className="pt-3 border-t border-surface/15 space-y-2 text-xs text-footer-text">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                    <span>Personalised guidance for Engineering, MBA, Law, Agri &amp; Arts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                    <span>Multi-stream cutoff, entrance &amp; college shortlisting support</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
