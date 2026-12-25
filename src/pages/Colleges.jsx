import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Info,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { DarkHeroShell } from '../components/common/DarkHeroShell';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingState } from '../components/common/LoadingState';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { CollegeCard } from '../components/colleges/CollegeCard';
import { CollegeModal } from '../components/colleges/CollegeModal';
import { CourseCard } from '../components/colleges/CourseCard';
import { MEDIA_ASSETS } from '../config/media';
import { DEMO_COLLEGES } from '../data/colleges';
import { COURSES, STATES, STREAMS } from '../data/courses';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const PAGE_SIZE = 6;

export function Colleges() {
  useDocumentMeta({
    title: 'Explore Colleges',
    description:
      'Discover higher education opportunities and filter demonstration colleges across Tamil Nadu, Karnataka, and Puducherry by stream, district, and course.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialStream = searchParams.get('stream') || '';

  const [collegeQuery, setCollegeQuery] = useState('');
  const [courseQuery, setCourseQuery] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedStream, setSelectedStream] = useState(initialStream);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [isFiltering, setIsFiltering] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [layoutMode, setLayoutMode] = useState('grid');

  useEffect(() => {
    const paramStream = searchParams.get('stream') || '';
    if (paramStream !== selectedStream) {
      setSelectedStream(paramStream);
      setVisibleCount(PAGE_SIZE);
    }
  }, [searchParams]);

  // Lock body scroll & handle Escape when Left Filter Drawer is open
  useEffect(() => {
    if (!filtersOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setFiltersOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [filtersOpen]);

  const stateCounts = useMemo(() => {
    return DEMO_COLLEGES.reduce((acc, item) => {
      acc[item.state] = (acc[item.state] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const streamCounts = useMemo(() => {
    return DEMO_COLLEGES.reduce((acc, item) => {
      acc[item.stream] = (acc[item.stream] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const availableDistricts = useMemo(() => {
    const source = selectedState
      ? DEMO_COLLEGES.filter((c) => c.state === selectedState)
      : DEMO_COLLEGES;
    return Array.from(new Set(source.map((c) => c.district))).sort();
  }, [selectedState]);

  useEffect(() => {
    if (selectedDistrict && !availableDistricts.includes(selectedDistrict)) {
      setSelectedDistrict('');
    }
  }, [availableDistricts, selectedDistrict]);

  const filteredColleges = useMemo(() => {
    const nameTerm = collegeQuery.trim().toLowerCase();
    const courseTerm = courseQuery.trim().toLowerCase();

    return DEMO_COLLEGES.filter((college) => {
      if (selectedState && college.state !== selectedState) return false;
      if (selectedDistrict && college.district !== selectedDistrict) return false;
      if (selectedStream && college.stream !== selectedStream) return false;
      if (nameTerm && !college.name.toLowerCase().includes(nameTerm)) return false;
      if (
        courseTerm &&
        !college.courses.some((course) => course.toLowerCase().includes(courseTerm))
      ) {
        return false;
      }
      return true;
    });
  }, [collegeQuery, courseQuery, selectedState, selectedDistrict, selectedStream]);

  const visibleColleges = filteredColleges.slice(0, visibleCount);
  const hasMore = visibleCount < filteredColleges.length;

  const activeFilterCount =
    (selectedState ? 1 : 0) +
    (selectedDistrict ? 1 : 0) +
    (selectedStream ? 1 : 0);

  const triggerFilterTransition = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 150);
  };

  const handleResetFilters = () => {
    setCollegeQuery('');
    setCourseQuery('');
    setSelectedState('');
    setSelectedDistrict('');
    setSelectedStream('');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  const handleStateChange = (value) => {
    setSelectedState(value);
    setVisibleCount(PAGE_SIZE);
    triggerFilterTransition();
  };

  const handleDistrictChange = (value) => {
    setSelectedDistrict(value);
    setVisibleCount(PAGE_SIZE);
    triggerFilterTransition();
  };

  const handleStreamChange = (value) => {
    setSelectedStream(value);
    setVisibleCount(PAGE_SIZE);
    if (value) {
      setSearchParams({ stream: value });
    } else {
      setSearchParams({});
    }
    triggerFilterTransition();
  };

  return (
    <>
      {/* Centered Dark Photo Hero */}
      <DarkHeroShell
        imageAsset={MEDIA_ASSETS.aboutCampus}
        leftContent={
          <>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
              EXPLORE COLLEGES
            </p>

            <h1 className="mt-3 font-heading text-[30px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white">
              Discover Colleges.{' '}
              <span className="text-[#F5B942]">Explore Opportunities.</span>
            </h1>

            <p className="mt-4 mx-auto max-w-2xl text-[15px] sm:text-lg text-[#E2E8EE] leading-relaxed">
              Explore higher education opportunities and compare institutions based on your preferred course, location and academic interests.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Button
                href="#college-directory"
                size="lg"
                className="w-full sm:w-auto !bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f]"
              >
                Browse Directory
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to="/book-counselling"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !border-white/80 !bg-transparent !text-white hover:!bg-white hover:!text-[#0F1F3D] hover:!border-white"
              >
                Book Counselling
              </Button>
            </div>
          </>
        }
      />

      <section id="college-directory" className="bg-soft py-10 sm:py-14 border-b border-border scroll-mt-24">
        <div className="mx-auto max-w-[1420px] px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Compact Notice Banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-border border-l-4 border-l-teal bg-surface px-4 py-3 text-xs sm:text-sm text-navy shadow-2xs">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-teal" aria-hidden="true" />
            <p>
              <strong>Sample Demonstration Directory:</strong> Profiles below are sample entries for exploring search and filtering—contact Adzura for verified institutional guidance.
            </p>
          </div>

          {/* Top Search & Filter Trigger Bar */}
          <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-card space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-4">
                <label
                  htmlFor="search-college-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate"
                >
                  College Name
                </label>
                <div className="relative mt-1.5">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
                    aria-hidden="true"
                  />
                  <input
                    id="search-college-name"
                    type="text"
                    value={collegeQuery}
                    onChange={(e) => {
                      setCollegeQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    placeholder="Search college name..."
                    className="w-full min-h-[44px] rounded-xl border border-border bg-soft/60 pl-10 pr-9 py-2 text-sm text-navy placeholder:text-slate-light focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                  {collegeQuery && (
                    <button
                      type="button"
                      onClick={() => setCollegeQuery('')}
                      aria-label="Clear college name search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate hover:text-navy cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4">
                <label
                  htmlFor="search-course-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate"
                >
                  Course Keyword
                </label>
                <div className="relative mt-1.5">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
                    aria-hidden="true"
                  />
                  <input
                    id="search-course-name"
                    type="text"
                    value={courseQuery}
                    onChange={(e) => {
                      setCourseQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    placeholder="e.g. Computer, Nursing, Law..."
                    className="w-full min-h-[44px] rounded-xl border border-border bg-soft/60 pl-10 pr-9 py-2 text-sm text-navy placeholder:text-slate-light focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                  {courseQuery && (
                    <button
                      type="button"
                      onClick={() => setCourseQuery('')}
                      aria-label="Clear course search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate hover:text-navy cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filters Sidebar Drawer Trigger + Count + Grid/List Switcher */}
              <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  aria-expanded={filtersOpen}
                  className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-navy-light transition-colors cursor-pointer"
                >
                  <SlidersHorizontal
                    className="h-4 w-4 text-[#F5B942]"
                    aria-hidden="true"
                  />
                  <span>Filter Options</span>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F5B942] px-1.5 text-xs font-bold text-[#0F1F3D] tabular-nums">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <div className="text-right text-xs text-slate whitespace-nowrap px-1">
                  <span className="font-bold text-navy text-sm tabular-nums">
                    {filteredColleges.length}
                  </span>{' '}
                  <span>found</span>
                </div>

                {/* Desktop Grid / List Switcher */}
                <div
                  className="hidden lg:inline-flex rounded-xl border border-border bg-soft p-0.5"
                  role="group"
                  aria-label="View layout"
                >
                  <button
                    type="button"
                    onClick={() => setLayoutMode('grid')}
                    aria-label="Grid view"
                    aria-pressed={layoutMode === 'grid'}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      layoutMode === 'grid'
                        ? 'bg-surface text-teal shadow-2xs'
                        : 'text-slate hover:text-navy'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('list')}
                    aria-label="List view"
                    aria-pressed={layoutMode === 'list'}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      layoutMode === 'list'
                        ? 'bg-surface text-teal shadow-2xs'
                        : 'text-slate hover:text-navy'
                    }`}
                  >
                    <List className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips Summary */}
            {(activeFilterCount > 0 || collegeQuery || courseQuery) && (
              <div className="pt-3 border-t border-border flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate">Active:</span>
                {selectedState && (
                  <button
                    type="button"
                    onClick={() => handleStateChange('')}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer"
                  >
                    {selectedState}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {selectedDistrict && (
                  <button
                    type="button"
                    onClick={() => handleDistrictChange('')}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer"
                  >
                    {selectedDistrict}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {selectedStream && (
                  <button
                    type="button"
                    onClick={() => handleStreamChange('')}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer"
                  >
                    {selectedStream}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="ml-auto text-xs font-semibold text-teal hover:text-navy underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          {/* Full-Width College Grid / List */}
          {isFiltering ? (
            <LoadingState message="Updating demonstration college results..." />
          ) : filteredColleges.length === 0 ? (
            <EmptyState
              title="No Matching Demonstration Colleges"
              description="No sample colleges matched your current search or filter selection. Clear the filters or talk to Adzura Educational Service for personalised options."
              actionLabel="Clear All Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <>
              <div
                className={
                  layoutMode === 'list'
                    ? 'grid grid-cols-1 gap-5'
                    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                }
              >
                {visibleColleges.map((college) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    layout={layoutMode}
                    onQuickView={setSelectedCollege}
                  />
                ))}
              </div>

              {hasMore && (
                <div className="pt-4 text-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More Colleges ({filteredColleges.length - visibleCount} remaining)
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Academic Streams Overview (#FFFFFF Pure White) */}
      <section className="py-14 sm:py-20 bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Academic Streams"
              title="Compare Higher Education Streams"
              description="Review key undergraduate and diploma streams before narrowing down your college shortlist."
            />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-stagger">
              {COURSES.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Slide-Over Right Filter Sidebar Drawer */}
      {filtersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Colleges"
        >
          <div
            className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
            onClick={() => setFiltersOpen(false)}
            aria-hidden="true"
          />

          <aside className="animate-slide-in-right relative z-10 flex h-full w-[min(90vw,360px)] flex-col bg-surface shadow-2xl border-l border-border">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-navy text-white">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
                <h2 className="font-heading text-base font-extrabold text-white">
                  Filter Colleges
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filter sidebar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Filter Sections */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* State */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                  State
                </h3>
                <div className="mt-2.5 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleStateChange('')}
                    className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      selectedState === ''
                        ? 'bg-navy text-white font-semibold'
                        : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                    }`}
                  >
                    <span>All States</span>
                    <span
                      className={`text-xs tabular-nums ${
                        selectedState === '' ? 'text-[#F5B942]' : 'text-slate'
                      }`}
                    >
                      {DEMO_COLLEGES.length}
                    </span>
                  </button>
                  {STATES.map((state) => (
                    <button
                      key={state}
                      type="button"
                      onClick={() => handleStateChange(state)}
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        selectedState === state
                          ? 'bg-navy text-white font-semibold'
                          : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                      }`}
                    >
                      <span>{state}</span>
                      <span
                        className={`text-xs tabular-nums ${
                          selectedState === state ? 'text-[#F5B942]' : 'text-slate'
                        }`}
                      >
                        {stateCounts[state] || 0}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* District */}
              <div className="pt-5 border-t border-border">
                <label
                  htmlFor="drawer-district"
                  className="block text-xs font-bold uppercase tracking-wider text-navy"
                >
                  District
                </label>
                <div className="relative mt-2.5">
                  <select
                    id="drawer-district"
                    value={selectedDistrict}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full min-h-[44px] appearance-none rounded-xl border border-border bg-soft pl-3.5 pr-9 py-2.5 text-sm font-medium text-navy focus:bg-surface focus:border-teal focus:outline-none cursor-pointer"
                  >
                    <option value="">All Districts</option>
                    {availableDistricts.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Academic Stream */}
              <div className="pt-5 border-t border-border">
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                  Academic Stream
                </h3>
                <div className="mt-2.5 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleStreamChange('')}
                    className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      selectedStream === ''
                        ? 'bg-teal text-white font-semibold'
                        : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                    }`}
                  >
                    <span>All Streams</span>
                    <span className="text-xs tabular-nums">{DEMO_COLLEGES.length}</span>
                  </button>
                  {STREAMS.map((stream) => (
                    <button
                      key={stream}
                      type="button"
                      onClick={() => handleStreamChange(stream)}
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        selectedStream === stream
                          ? 'bg-teal text-white font-semibold'
                          : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                      }`}
                    >
                      <span className="truncate pr-2">{stream}</span>
                      <span className="text-xs tabular-nums shrink-0">
                        {streamCounts[stream] || 0}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="border-t border-border bg-soft p-4 space-y-2.5">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setFiltersOpen(false)}
              >
                Show {filteredColleges.length} Colleges
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={handleResetFilters}
              >
                <RotateCcw className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                Reset All Filters
              </Button>
            </div>
          </aside>
        </div>
      )}

      <CollegeModal
        college={selectedCollege}
        onClose={() => setSelectedCollege(null)}
      />

      <CTASection bgClass="bg-soft" />
    </>
  );
}
