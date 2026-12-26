import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  List,
  MapPin,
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
import { COURSES, STATES, STREAMS } from '../data/courses';
import { useColleges } from '../hooks/useColleges';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const PAGE_SIZE = 6;

export function Colleges() {
  useDocumentMeta({
    title: 'Explore Colleges',
    description:
      'Discover higher education opportunities and filter colleges across Tamil Nadu, Karnataka, and Puducherry by stream, district, and course.',
  });

  const { colleges, loading: collegesLoading } = useColleges();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialStream = searchParams.get('stream') || '';
  const initialQuery = searchParams.get('q') || '';

  const [collegeQuery, setCollegeQuery] = useState(initialQuery);
  const [courseQuery, setCourseQuery] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedStream, setSelectedStream] = useState(initialStream);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [layoutMode, setLayoutMode] = useState('grid');
  const [districtSearch, setDistrictSearch] = useState('');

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
    return colleges.reduce((acc, item) => {
      acc[item.state] = (acc[item.state] || 0) + 1;
      return acc;
    }, {});
  }, [colleges]);

  const streamCounts = useMemo(() => {
    return colleges.reduce((acc, item) => {
      acc[item.stream] = (acc[item.stream] || 0) + 1;
      return acc;
    }, {});
  }, [colleges]);

  const availableDistricts = useMemo(() => {
    const source = selectedState
      ? colleges.filter((c) => c.state === selectedState)
      : colleges;
    return Array.from(new Set(source.map((c) => c.district).filter(Boolean))).sort();
  }, [colleges, selectedState]);

  const districtCounts = useMemo(() => {
    const source = selectedState
      ? colleges.filter((c) => c.state === selectedState)
      : colleges;
    return source.reduce((acc, item) => {
      if (item.district) {
        acc[item.district] = (acc[item.district] || 0) + 1;
      }
      return acc;
    }, {});
  }, [colleges, selectedState]);

  const totalDistrictSourceCount = useMemo(() => {
    if (!selectedState) return colleges.length;
    return stateCounts[selectedState] || 0;
  }, [colleges.length, selectedState, stateCounts]);

  const filteredDrawerDistricts = useMemo(() => {
    const q = districtSearch.trim().toLowerCase();
    if (!q) return availableDistricts;
    return availableDistricts.filter((d) => d.toLowerCase().includes(q));
  }, [availableDistricts, districtSearch]);

  useEffect(() => {
    if (selectedDistrict && !availableDistricts.includes(selectedDistrict)) {
      setSelectedDistrict('');
    }
  }, [availableDistricts, selectedDistrict]);

  const filteredColleges = useMemo(() => {
    const nameTerm = collegeQuery.trim().toLowerCase();
    const courseTerm = courseQuery.trim().toLowerCase();

    return colleges.filter((college) => {
      if (selectedState && college.state !== selectedState) return false;
      if (selectedDistrict && college.district !== selectedDistrict) return false;
      if (selectedStream && college.stream !== selectedStream) return false;
      if (nameTerm && !college.name.toLowerCase().includes(nameTerm)) return false;
      if (
        courseTerm &&
        !(college.courses || []).some((course) => course.toLowerCase().includes(courseTerm))
      ) {
        return false;
      }
      return true;
    });
  }, [colleges, collegeQuery, courseQuery, selectedState, selectedDistrict, selectedStream]);

  const visibleColleges = filteredColleges.slice(0, visibleCount);
  const hasMore = visibleCount < filteredColleges.length;

  const activeFilterCount =
    (selectedState ? 1 : 0) +
    (selectedDistrict ? 1 : 0) +
    (selectedStream ? 1 : 0);

  const handleResetFilters = () => {
    setCollegeQuery('');
    setCourseQuery('');
    setDistrictSearch('');
    setSelectedState('');
    setSelectedDistrict('');
    setSelectedStream('');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  const handleStateChange = (value) => {
    setSelectedState(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleDistrictChange = (value) => {
    setSelectedDistrict(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleStreamChange = (value) => {
    setSelectedStream(value);
    setVisibleCount(PAGE_SIZE);
    if (value) {
      setSearchParams({ stream: value });
    } else {
      setSearchParams({});
    }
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
          {/* Top Search & Filter Trigger Bar */}
          <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-card space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-3">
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

              <div className="lg:col-span-3">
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

              {/* District Quick Filter */}
              <div className="sm:col-span-2 lg:col-span-2">
                <label
                  htmlFor="top-filter-district"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate"
                >
                  District
                </label>
                <div className="relative mt-1.5">
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
                    aria-hidden="true"
                  />
                  <select
                    id="top-filter-district"
                    value={selectedDistrict}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    aria-label="Filter by district"
                    className={`w-full min-h-[44px] appearance-none rounded-xl border pl-9 pr-8 py-2 text-sm font-medium focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15 cursor-pointer ${
                      selectedDistrict
                        ? 'border-teal bg-teal-soft/50 text-navy font-semibold'
                        : 'border-border bg-soft/60 text-navy'
                    }`}
                  >
                    <option value="">All Districts</option>
                    {availableDistricts.map((district) => (
                      <option key={district} value={district}>
                        {district} ({districtCounts[district] || 0})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate"
                    aria-hidden="true"
                  />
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
                  className="hidden lg:inline-flex rounded-xl border border-border bg-soft p-0.5 shrink-0"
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
            {(activeFilterCount > 0 || collegeQuery.trim() || courseQuery.trim()) && (
              <div className="pt-3 border-t border-border flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate">Active:</span>
                {collegeQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setCollegeQuery('');
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer hover:bg-teal/15"
                  >
                    Name: {collegeQuery.trim()}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {courseQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setCourseQuery('');
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer hover:bg-teal/15"
                  >
                    Course: {courseQuery.trim()}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {selectedState && (
                  <button
                    type="button"
                    onClick={() => handleStateChange('')}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer hover:bg-teal/15"
                  >
                    {selectedState}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {selectedDistrict && (
                  <button
                    type="button"
                    onClick={() => handleDistrictChange('')}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer hover:bg-teal/15"
                  >
                    {selectedDistrict}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {selectedStream && (
                  <button
                    type="button"
                    onClick={() => handleStreamChange('')}
                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal cursor-pointer hover:bg-teal/15"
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
          {collegesLoading ? (
            <LoadingState message="Loading college listings..." />
          ) : filteredColleges.length === 0 ? (
            <EmptyState
              title={colleges.length === 0 ? 'No Colleges Published Yet' : 'No Matching Colleges'}
              description={
                colleges.length === 0
                  ? 'Colleges added through the Adzura Admin Portal will appear here automatically. Contact our counsellor directly for immediate shortlisting help.'
                  : 'No colleges matched your current search or filter selection. Clear the filters or talk to Adzura Educational Service for personalised options.'
              }
              actionLabel={colleges.length === 0 ? undefined : 'Clear All Filters'}
              onAction={colleges.length === 0 ? undefined : handleResetFilters}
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
                <div className="pt-6 flex flex-col items-center gap-2.5 text-center">
                  <p className="text-xs font-semibold text-slate tabular-nums">
                    Showing {visibleColleges.length} of {filteredColleges.length} colleges
                  </p>
                  <Button
                    variant="navy"
                    size="lg"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="w-full sm:w-auto px-7 shadow-card"
                  >
                    <span>
                      Load More Colleges ({filteredColleges.length - visibleCount} remaining)
                    </span>
                    <ChevronDown className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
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

      {/* Slide-Over Right Filter Sidebar Drawer (Portalled to body for exact viewport placement) */}
      {filtersOpen &&
        typeof document !== 'undefined' &&
        createPortal(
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

            <aside className="animate-slide-in-right relative z-10 flex h-[100dvh] max-h-[100dvh] w-full max-w-[380px] flex-col bg-surface shadow-2xl border-l border-border">
              {/* Drawer Header */}
              <div className="flex shrink-0 items-center justify-between px-5 py-4 bg-navy text-white">
                <div className="flex items-center gap-2.5">
                  <SlidersHorizontal className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
                  <h2 className="font-heading text-base font-extrabold text-white">
                    Filter Colleges
                  </h2>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F5B942] px-1.5 text-[11px] font-bold text-[#0F1F3D] tabular-nums">
                      {activeFilterCount}
                    </span>
                  )}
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
              <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-6">
                {/* State */}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                      State
                    </h3>
                    {selectedState && (
                      <button
                        type="button"
                        onClick={() => handleStateChange('')}
                        className="text-xs font-semibold text-teal hover:text-navy cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => handleStateChange('')}
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        selectedState === ''
                          ? 'bg-navy text-white font-semibold shadow-2xs'
                          : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                      }`}
                    >
                      <span>All States</span>
                      <span
                        className={`text-xs tabular-nums ${
                          selectedState === '' ? 'text-[#F5B942] font-bold' : 'text-slate'
                        }`}
                      >
                        {colleges.length}
                      </span>
                    </button>
                    {STATES.map((state) => (
                      <button
                        key={state}
                        type="button"
                        onClick={() => handleStateChange(state)}
                        className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                          selectedState === state
                            ? 'bg-navy text-white font-semibold shadow-2xs'
                            : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                        }`}
                      >
                        <span>{state}</span>
                        <span
                          className={`text-xs tabular-nums ${
                            selectedState === state ? 'text-[#F5B942] font-bold' : 'text-slate'
                          }`}
                        >
                          {stateCounts[state] || 0}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* District Wise Filter */}
                <div className="pt-5 border-t border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                      District ({availableDistricts.length})
                    </h3>
                    {selectedDistrict && (
                      <button
                        type="button"
                        onClick={() => handleDistrictChange('')}
                        className="text-xs font-semibold text-teal hover:text-navy cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  {availableDistricts.length > 6 && (
                    <div className="relative mt-2.5">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-teal"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={districtSearch}
                        onChange={(e) => setDistrictSearch(e.target.value)}
                        placeholder="Find district..."
                        aria-label="Filter district list"
                        className="w-full min-h-[38px] rounded-xl border border-border bg-soft pl-8 pr-8 py-1.5 text-xs font-medium text-navy placeholder:text-slate-light focus:bg-surface focus:border-teal focus:outline-none"
                      />
                      {districtSearch && (
                        <button
                          type="button"
                          onClick={() => setDistrictSearch('')}
                          aria-label="Clear district search"
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate hover:text-navy cursor-pointer"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}

                  <div className="mt-2.5 max-h-60 overflow-y-auto pr-1 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => handleDistrictChange('')}
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        selectedDistrict === ''
                          ? 'bg-navy text-white font-semibold shadow-2xs'
                          : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                      }`}
                    >
                      <span>All Districts</span>
                      <span
                        className={`text-xs tabular-nums ${
                          selectedDistrict === '' ? 'text-[#F5B942] font-bold' : 'text-slate'
                        }`}
                      >
                        {totalDistrictSourceCount}
                      </span>
                    </button>
                    {filteredDrawerDistricts.length === 0 ? (
                      <p className="px-2 py-2 text-xs text-slate">
                        No matching districts found.
                      </p>
                    ) : (
                      filteredDrawerDistricts.map((district) => (
                        <button
                          key={district}
                          type="button"
                          onClick={() => handleDistrictChange(district)}
                          className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                            selectedDistrict === district
                              ? 'bg-navy text-white font-semibold shadow-2xs'
                              : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                          }`}
                        >
                          <span className="truncate pr-2">{district}</span>
                          <span
                            className={`text-xs tabular-nums shrink-0 ${
                              selectedDistrict === district
                                ? 'text-[#F5B942] font-bold'
                                : 'text-slate'
                            }`}
                          >
                            {districtCounts[district] || 0}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>

                {/* Academic Stream */}
                <div className="pt-5 border-t border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                      Academic Stream
                    </h3>
                    {selectedStream && (
                      <button
                        type="button"
                        onClick={() => handleStreamChange('')}
                        className="text-xs font-semibold text-teal hover:text-navy cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => handleStreamChange('')}
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        selectedStream === ''
                          ? 'bg-navy text-white font-semibold shadow-2xs'
                          : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                      }`}
                    >
                      <span>All Streams</span>
                      <span
                        className={`text-xs tabular-nums ${
                          selectedStream === '' ? 'text-[#F5B942] font-bold' : 'text-slate'
                        }`}
                      >
                        {colleges.length}
                      </span>
                    </button>
                    {STREAMS.map((stream) => (
                      <button
                        key={stream}
                        type="button"
                        onClick={() => handleStreamChange(stream)}
                        className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                          selectedStream === stream
                            ? 'bg-navy text-white font-semibold shadow-2xs'
                            : 'bg-soft text-navy hover:bg-teal-soft hover:text-teal'
                        }`}
                      >
                        <span className="truncate pr-2">{stream}</span>
                        <span
                          className={`text-xs tabular-nums shrink-0 ${
                            selectedStream === stream ? 'text-[#F5B942] font-bold' : 'text-slate'
                          }`}
                        >
                          {streamCounts[stream] || 0}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Drawer Footer */}
              <div className="shrink-0 border-t border-border bg-soft p-4 space-y-2">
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
          </div>,
          document.body
        )}

      <CollegeModal
        college={selectedCollege}
        onClose={() => setSelectedCollege(null)}
      />

      <CTASection bgClass="bg-soft" />
    </>
  );
}
