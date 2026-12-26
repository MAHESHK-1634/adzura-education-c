import { Phone, ShieldCheck, UserCheck } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { GmailIcon } from '../components/common/GmailIcon';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { BookingForm } from '../components/forms/BookingForm';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function BookCounselling() {
  const companyInfo = useCompanyInfo();
  useDocumentMeta({
    title: `Book Counselling with ${companyInfo.counsellor.displayName}`,
    description: `Book a personalised admission counselling session with Lead Educational Counsellor ${companyInfo.counsellor.displayName} (${companyInfo.contacts.primaryPhone}) for Engineering, MBA, Law, Agriculture, Arts & Science, and Paramedical courses.`,
    canonicalPath: '/book-counselling',
  });
  const location = useLocation();
  const routeState = location.state || {};

  return (
    <section className="bg-ivory py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Book Counselling"
          title="Let's Plan Your Academic Future Together."
          description="Connect with Adzura Educational Service for guidance on courses, colleges and admission procedures."
        />

        <Reveal>
          <div className="mt-7 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8">
              <BookingForm
                initialCollege={routeState.preferredCollege || ''}
                initialDistrict={routeState.preferredDistrict || ''}
                initialCourse={routeState.preferredCourse || ''}
                initialState={routeState.preferredState || ''}
                initialPurpose={routeState.purpose || ''}
              />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl bg-navy p-6 sm:p-8 text-surface shadow-card space-y-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface/10 text-gold">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-surface">Direct Counsellor Support</h2>
                  <p className="mt-2 text-sm text-footer-text leading-relaxed">
                    Prefer speaking directly before booking? Reach out to{' '}
                    <strong className="text-surface">{companyInfo.counsellor.displayName}</strong>{' '}
                    using the confirmed contact details below.
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-surface/15 text-sm">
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
                    className="flex items-center gap-2.5 text-surface/90 hover:text-gold transition-colors break-all"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
                      <GmailIcon className="h-full w-full" />
                    </span>
                    <span>{companyInfo.contacts.email}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-surface p-6 shadow-card space-y-3">
                <div className="flex items-center gap-2 font-heading text-base font-bold text-navy">
                  <ShieldCheck className="h-5 w-5 text-teal" aria-hidden="true" />
                  What to Keep Ready
                </div>
                <ul className="space-y-2 text-sm text-slate list-disc pl-5">
                  <li>Class 10 &amp; Class 12 marks or subject stream</li>
                  <li>Preferred degree courses or backup branches</li>
                  <li>Preferred states/districts and budget questions</li>
                </ul>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
