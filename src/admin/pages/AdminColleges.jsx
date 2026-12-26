import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronRight, MapPin, Pencil, Plus, Upload } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { resolveMediaUrl } from '../../config/media';
import { STATES, STREAMS } from '../../data/courses';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  AdminSearchInput,
  AdminSelect,
  AdminTablePagination,
} from '../components/AdminControls';
import { AdminPageHeader } from '../components/AdminPageHeader';
import { useAdminData } from '../context/AdminContext';
import { TN_SPREADSHEET_COLLEGES } from '../data/excelCollegesImport';

export function AdminColleges() {
  useDocumentMeta({
    title: 'Colleges Directory',
    description: 'Manage college profiles shown in Explore Colleges.',
  });

  const navigate = useNavigate();
  const { colleges, importCollegesCatalog } = useAdminData();
  const [search, setSearch] = useState('');
  const [streamFilter, setStreamFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [importing, setImporting] = useState(false);
  const [importFeedback, setImportFeedback] = useState(null);

  const pendingImportCount = useMemo(() => {
    const existingSlugs = new Set(colleges.map((c) => c.slug).filter(Boolean));
    return TN_SPREADSHEET_COLLEGES.filter((item) => !existingSlugs.has(item.slug)).length;
  }, [colleges]);

  const handleImportDirectory = async () => {
    if (importing || pendingImportCount === 0) return;
    setImporting(true);
    setImportFeedback(null);
    try {
      const result = await importCollegesCatalog(TN_SPREADSHEET_COLLEGES);
      setImportFeedback({
        type: 'success',
        message: `Uploaded ${result.added} institutions with the default campus image${
          result.skipped ? ` (${result.skipped} existing entries preserved)` : ''
        }.`,
      });
    } catch (err) {
      setImportFeedback({
        type: 'error',
        message: err?.message || 'Unable to upload the college directory right now.',
      });
    } finally {
      setImporting(false);
    }
  };

  const availableDistricts = useMemo(() => {
    const source = stateFilter
      ? colleges.filter((c) => c.state === stateFilter)
      : colleges;
    return Array.from(new Set(source.map((c) => c.district).filter(Boolean))).sort();
  }, [colleges, stateFilter]);

  useEffect(() => {
    if (districtFilter && !availableDistricts.includes(districtFilter)) {
      setDistrictFilter('');
    }
  }, [availableDistricts, districtFilter]);

  const filteredColleges = useMemo(() => {
    const q = search.trim().toLowerCase();
    return colleges.filter((c) => {
      if (streamFilter && c.stream !== streamFilter) return false;
      if (stateFilter && c.state !== stateFilter) return false;
      if (districtFilter && c.district !== districtFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q) ||
        c.shortCode?.toLowerCase().includes(q) ||
        c.courses.some((course) => course.toLowerCase().includes(q))
      );
    });
  }, [colleges, search, streamFilter, stateFilter, districtFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, streamFilter, stateFilter, districtFilter, pageSize]);

  const paginatedColleges = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredColleges.slice(start, start + pageSize);
  }, [filteredColleges, currentPage, pageSize]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Directory"
        title="Colleges Directory"
        description="Click any college row to open its full profile editor including courses, cutoff range, and campus highlights."
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            {pendingImportCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleImportDirectory}
                disabled={importing}
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                {importing
                  ? 'Uploading Directory...'
                  : `Upload Directory (${pendingImportCount})`}
              </Button>
            )}
            <Button to="/admin/colleges/new" variant="primary" size="sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add College
            </Button>
          </div>
        }
      />

      {importFeedback && (
        <div
          role={importFeedback.type === 'error' ? 'alert' : 'status'}
          className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium ${
            importFeedback.type === 'error'
              ? 'border-[#F2B8B5] bg-[#FDF3F2] text-[#9E2A2B]'
              : 'border-[#B8E2D8] bg-[#EEF9F6] text-[#116454]'
          }`}
        >
          {importFeedback.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span>{importFeedback.message}</span>
        </div>
      )}

      {/* Styled Search & Dropdown Filter Bar */}
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-card grid grid-cols-1 md:grid-cols-12 gap-3">
        <AdminSearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search college name, code, district, or course..."
          ariaLabel="Search colleges"
          className="md:col-span-4"
        />

        <AdminSelect
          value={streamFilter}
          onChange={(e) => setStreamFilter(e.target.value)}
          ariaLabel="Filter colleges by stream"
          wrapperClassName="md:col-span-3"
        >
          <option value="">All Streams</option>
          {STREAMS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </AdminSelect>

        <AdminSelect
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          ariaLabel="Filter colleges by state"
          wrapperClassName="md:col-span-2"
        >
          <option value="">All States</option>
          {STATES.map((st) => (
            <option key={st} value={st}>{st}</option>
          ))}
        </AdminSelect>

        <AdminSelect
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          ariaLabel="Filter colleges by district"
          wrapperClassName="md:col-span-3"
        >
          <option value="">All Districts</option>
          {availableDistricts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </AdminSelect>
      </div>

      {filteredColleges.length === 0 ? (
        <EmptyState
          title="No Matching Colleges"
          description="Clear filters or add a new college listing."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearch('');
            setStreamFilter('');
            setStateFilter('');
            setDistrictFilter('');
          }}
        />
      ) : (
        <>
          {/* Mobile Clickable Cards */}
          <div className="md:hidden space-y-3">
            {paginatedColleges.map((college) => {
              const thumb = resolveMediaUrl(college.image);
              return (
                <article
                  key={college.id}
                  onClick={() => navigate(`/admin/colleges/${college.id}/edit`)}
                  className="rounded-2xl border border-border border-l-4 border-l-[#0F1F3D] bg-surface shadow-card overflow-hidden hover:border-teal/40 transition-all cursor-pointer"
                >
                  <div className="flex gap-3.5 p-3.5 items-center">
                    <img
                      src={thumb}
                      alt={college.name}
                      className="h-20 w-20 rounded-xl object-cover shrink-0 bg-soft border border-border"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <span className="inline-block rounded-full bg-teal-soft px-2.5 py-0.5 text-[10px] font-bold uppercase text-teal">
                        {college.stream}
                      </span>
                      <h2 className="font-heading text-sm font-extrabold text-navy line-clamp-2">
                        {college.name}
                      </h2>
                      <p className="text-xs text-slate flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 text-teal shrink-0" aria-hidden="true" />
                        {college.location}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate shrink-0" aria-hidden="true" />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Coloured Data Table */}
          <div className="hidden md:block rounded-2xl border border-border bg-surface shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-[#0F1F3D] to-[#17305C] text-[11px] font-bold uppercase tracking-wider text-[#E2E8F0]">
                    <th className="py-4 px-4 text-[#F5B942]">#</th>
                    <th className="py-4 px-4">College Profile</th>
                    <th className="py-4 px-4">Stream &amp; Location</th>
                    <th className="py-4 px-4">Courses</th>
                    <th className="py-4 px-4">Cutoff Range</th>
                    <th className="py-4 px-4 text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {paginatedColleges.map((college, idx) => {
                    const thumb = resolveMediaUrl(college.image);
                    return (
                      <tr
                        key={college.id}
                        onClick={() => navigate(`/admin/colleges/${college.id}/edit`)}
                        className="even:bg-[#F8FAFC] hover:bg-[#EEF7F7]/85 transition-colors cursor-pointer group"
                      >
                        <td className="py-3.5 px-4 text-xs font-bold text-slate tabular-nums">
                          {(currentPage - 1) * pageSize + idx + 1}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <img
                              src={thumb}
                              alt={college.name}
                              className="h-12 w-16 rounded-xl object-cover shrink-0 border border-border bg-soft"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="min-w-0">
                              <p className="font-heading font-bold text-navy group-hover:text-teal transition-colors line-clamp-1">
                                {college.name}
                              </p>
                              <p className="text-xs text-slate mt-0.5 tabular-nums">
                                <span className="font-semibold text-navy/80">
                                  {college.shortCode}
                                </span>{' '}
                                • {college.institutionType}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block rounded-full bg-teal-soft border border-[#CBE5E7] px-2.5 py-0.5 text-[11px] font-bold text-teal">
                            {college.stream}
                          </span>
                          <p className="text-xs text-slate mt-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-teal" aria-hidden="true" />
                            {college.location}
                          </p>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center rounded-lg bg-[#FEF7E6] border border-[#F3DFB1] px-2 py-0.5 text-xs font-bold text-[#9A6700] tabular-nums">
                            {college.courses.length} programmes
                          </span>
                          <p className="text-[11px] text-slate truncate max-w-[200px] mt-1">
                            {college.courses[0]}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 tabular-nums text-xs font-semibold text-navy">
                          {college.sampleCutoffRange ? (
                            <span className="rounded-lg bg-soft border border-border px-2.5 py-1">
                              {college.sampleCutoffRange.min} – {college.sampleCutoffRange.max} / 200
                            </span>
                          ) : (
                            <span className="text-slate">—</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-soft px-2.5 py-1.5 text-xs font-bold text-teal group-hover:bg-teal group-hover:text-white transition-colors">
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <AdminTablePagination
            totalItems={filteredColleges.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            itemLabel="colleges"
          />
        </>
      )}
    </div>
  );
}
