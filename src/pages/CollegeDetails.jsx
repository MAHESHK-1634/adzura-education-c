import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowLeft, BookOpen, CheckCircle2, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingState } from '../components/common/LoadingState';
import { Reveal } from '../components/common/Reveal';
import { resolveMediaUrl } from '../config/media';
import { buildCanonicalUrl } from '../config/seo';
import { STREAM_TO_BOOKING_COURSE } from '../data/courses';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { fetchCollegeBySlug } from '../services/firebaseService';

export function CollegeDetails() {
  const { slug } = useParams();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchCollegeBySlug(slug)
      .then((item) => {
        if (active) {
          setCollege(item);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setCollege(null);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const collegeSchema = useMemo(() => {
    if (!college) return null;
    const pageUrl = buildCanonicalUrl(`/colleges/${slug}`);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollegeOrUniversity',
          name: college.name,
          description: college.overview,
          url: pageUrl,
          address: {
            '@type': 'PostalAddress',
            addressLocality: college.district,
            addressRegion: college.state,
            addressCountry: 'IN',
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: buildCanonicalUrl('/'),
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Explore Colleges',
              item: buildCanonicalUrl('/colleges'),
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: college.name,
              item: pageUrl,
            },
          ],
        },
      ],
    };
  }, [college, slug]);

  useDocumentMeta({
    title: college ? college.name : 'College Details',
    description: college
      ? college.overview
      : 'College profile details on Adzura Educational Service.',
    canonicalPath: slug ? `/colleges/${slug}` : '/colleges',
    noindex: !loading && !college,
    jsonLd: collegeSchema,
  });

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 max-w-3xl mx-auto">
        <LoadingState message="Loading college profile..." />
      </section>
    );
  }

  if (!college) {
    return (
      <section className="py-20 px-4 sm:px-6 max-w-3xl mx-auto">
        <EmptyState
          title="College Profile Not Found"
          description="The requested college listing could not be found. Browse our directory or contact Adzura Educational Service directly."
          actionLabel="Back to Explore Colleges"
          onAction={() => window.history.back()}
        />
      </section>
    );
  }

  const imageUrl = resolveMediaUrl(college.image);

  return (
    <>
      <section className="bg-ivory py-12 sm:py-16 border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/colleges"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-navy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Explore Colleges
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-teal-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal border border-teal/20">
                  {college.stream}
                </span>
                {college.shortCode && (
                  <span className="rounded-full bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy border border-border tabular-nums">
                    {college.shortCode}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
                {college.name}
              </h1>

              <p className="flex items-center gap-2 text-base font-medium text-slate">
                <MapPin className="h-4 w-4 text-teal shrink-0" aria-hidden="true" />
                {college.location} • {college.institutionType}
              </p>

              <p className="text-base text-slate leading-relaxed">{college.overview}</p>

              <div className="rounded-2xl border border-border border-l-4 border-l-teal bg-surface p-4 flex items-start gap-3 text-sm text-navy shadow-2xs">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-teal" aria-hidden="true" />
                <p>{college.admissionNotes}</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-card">
                <img
                  src={imageUrl}
                  alt={college.image?.alt || college.name}
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal-stagger">
              <div className="rounded-3xl border border-border bg-ivory p-6 sm:p-8 shadow-card">
                <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
                  <BookOpen className="h-5 w-5 text-teal" aria-hidden="true" />
                  Available Courses
                </h2>
                <ul className="mt-5 space-y-3">
                  {college.courses.map((course) => (
                    <li
                      key={course}
                      className="rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-navy"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-ivory p-6 sm:p-8 shadow-card flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-navy">Institution Overview Notes</h2>
                  <ul className="mt-5 space-y-3.5">
                    {college.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate">
                        <CheckCircle2 className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row flex-wrap gap-3">
                  <Button
                    to="/book-counselling"
                    state={{
                      preferredCollege: college.name,
                      preferredDistrict: college.district,
                      preferredCourse: STREAM_TO_BOOKING_COURSE[college.stream] || 'Other',
                      preferredState: college.state,
                      purpose: `Admission guidance regarding ${college.name} (${college.district}, ${college.state})`,
                    }}
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Enquire About This College
                  </Button>
                  <Button to="/cutoff-calculator" variant="outline" size="lg" className="w-full sm:w-auto">
                    Calculate TNEA Cutoff
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection bgClass="bg-ivory" />
    </>
  );
}
