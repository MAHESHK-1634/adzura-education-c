import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronRight, Download, Phone, Plus } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { BOOKING_COURSE_OPTIONS } from '../../data/courses';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  AdminSearchInput,
  AdminSelect,
  AdminTablePagination,
} from '../components/AdminControls';
import { AdminPageHeader } from '../components/AdminPageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useAdminData } from '../context/AdminContext';
import { sanitizeCsvCell } from '../../utils/security';

const BOOKING_STATUSES = ['All', 'Pending', 'Scheduled', 'Completed', 'Cancelled'];

export function AdminBookings() {
  useDocumentMeta({
    title: 'Counselling Bookings',
    description: 'Manage counselling booking requests in Adzura Admin Portal.',
  });

  const navigate = useNavigate();
  const { bookings, updateBooking } = useAdminData();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [courseFilter, setCourseFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'All' && b.status !== statusFilter) return false;
      if (courseFilter !== 'All' && b.preferredCourse !== courseFilter) return false;
      if (!q) return true;
      return (
        b.studentName.toLowerCase().includes(q) ||
        (b.nativeCity && b.nativeCity.toLowerCase().includes(q)) ||
        (b.preferredCollege && b.preferredCollege.toLowerCase().includes(q)) ||
        (b.preferredDistrict && b.preferredDistrict.toLowerCase().includes(q)) ||
        b.mobileNumber.toLowerCase().includes(q)
      );
    });
  }, [bookings, search, statusFilter, courseFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, courseFilter, pageSize]);

  const paginatedBookings = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredBookings.slice(start, start + pageSize);
  }, [filteredBookings, currentPage, pageSize]);

  const handleExportCsv = () => {
    const header = [
      'Student Name',
      'Native City',
      'Mobile',
      'Email',
      'Qualification',
      'Preferred College',
      'College District',
      'Course',
      'State',
      'Date',
      'Status',
      'Purpose',
    ];
    const rows = filteredBookings.map((b) =>
      [
        b.studentName,
        b.nativeCity || b.parentName || '',
        b.mobileNumber,
        b.email || '',
        b.currentQualification,
        b.preferredCollege || '',
        b.preferredDistrict || '',
        b.preferredCourse,
        b.preferredState,
        b.preferredDate,
        b.status,
        b.purpose,
      ]
        .map(sanitizeCsvCell)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'adzura-counselling-bookings.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Appointments"
        title="Counselling Bookings"
        description="Click any booking row to inspect complete student details, update status, and record counsellor notes."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={handleExportCsv}>
              <Download className="h-4 w-4 text-teal" aria-hidden="true" />
              Export CSV
            </Button>
            <Button to="/admin/bookings/new" variant="primary" size="sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Booking
            </Button>
          </>
        }
      />

      {/* Styled Search & Dropdown Filters */}
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-card grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <AdminSearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search student, city, college, or mobile..."
          ariaLabel="Search counselling bookings"
          className="md:col-span-4"
        />

        <div className="md:col-span-5 flex flex-wrap items-center gap-1.5">
          {BOOKING_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold cursor-pointer transition-colors ${
                statusFilter === status
                  ? 'bg-[#0F1F3D] text-[#F5B942] shadow-xs'
                  : 'bg-ivory border border-border text-slate hover:border-teal/40 hover:text-navy'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <AdminSelect
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          ariaLabel="Filter bookings by course"
          wrapperClassName="md:col-span-3"
        >
          <option value="All">All Courses</option>
          {BOOKING_COURSE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </AdminSelect>
      </div>

      {filteredBookings.length === 0 ? (
        <EmptyState
          title="No Matching Counselling Requests"
          description="Try clearing the search query or switching status filter."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearch('');
            setStatusFilter('All');
            setCourseFilter('All');
          }}
        />
      ) : (
        <>
          {/* Mobile Clickable Cards */}
          <div className="md:hidden space-y-3">
            {paginatedBookings.map((booking, idx) => (
              <article
                key={booking.id}
                onClick={() => navigate(`/admin/bookings/${booking.id}`)}
                className="rounded-2xl border border-border border-l-4 border-l-teal bg-surface p-4 shadow-card hover:border-teal/40 transition-all space-y-3 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate tabular-nums">
                      #{(currentPage - 1) * pageSize + idx + 1}
                    </span>
                    <h2 className="font-heading text-base font-extrabold text-navy truncate">
                      {booking.studentName}
                    </h2>
                    <p className="text-xs text-slate mt-0.5">
                      {booking.nativeCity
                        ? `Native: ${booking.nativeCity}`
                        : booking.currentQualification}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="grid grid-cols-2 gap-2 rounded-xl bg-soft p-3 text-xs">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate">
                      Course &amp; District
                    </span>
                    <span className="font-bold text-teal">{booking.preferredCourse}</span>
                    <span className="block text-[11px] text-slate truncate">
                      {booking.preferredDistrict
                        ? `${booking.preferredDistrict}, ${booking.preferredState}`
                        : booking.preferredState}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate">
                      Counselling Date
                    </span>
                    <span className="font-bold text-navy tabular-nums">
                      {booking.preferredDate}
                    </span>
                    <span className="block text-[11px] text-slate truncate">
                      {booking.preferredCollege || booking.currentQualification}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <a
                    href={`tel:${booking.mobileNumber.replace(/\s+/g, '')}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBE5E7] bg-[#EFF8F8] px-3 py-2 text-xs font-semibold text-navy tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    {booking.mobileNumber}
                  </a>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-teal">
                    View Details
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop Coloured Data Table */}
          <div className="hidden md:block rounded-2xl border border-border bg-surface shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-[#0F1F3D] to-[#17305C] text-[11px] font-bold uppercase tracking-wider text-[#E2E8F0]">
                    <th className="py-4 px-4 text-[#F5B942]">#</th>
                    <th className="py-4 px-4">Student &amp; Native City</th>
                    <th className="py-4 px-4">Course, College &amp; District</th>
                    <th className="py-4 px-4">Counselling Date</th>
                    <th className="py-4 px-4">Status</th>
                    <th className="py-4 px-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {paginatedBookings.map((booking, idx) => (
                    <tr
                      key={booking.id}
                      onClick={() => navigate(`/admin/bookings/${booking.id}`)}
                      className="even:bg-[#F8FAFC] hover:bg-[#EEF7F7]/85 transition-colors cursor-pointer group"
                    >
                      <td className="py-4 px-4 text-xs font-bold text-slate tabular-nums">
                        {(currentPage - 1) * pageSize + idx + 1}
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-heading font-bold text-navy group-hover:text-teal transition-colors">
                          {booking.studentName}
                        </p>
                        <p className="text-xs text-slate mt-0.5">
                          {booking.nativeCity ? `${booking.nativeCity} • ` : ''}
                          <span className="tabular-nums font-medium">{booking.mobileNumber}</span>
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-block rounded-full bg-teal-soft border border-[#CBE5E7] px-2.5 py-0.5 text-xs font-bold text-teal">
                          {booking.preferredCourse}
                        </span>
                        <p className="text-xs text-slate mt-1 truncate max-w-[240px]">
                          {booking.preferredCollege ||
                            (booking.preferredDistrict
                              ? `${booking.preferredDistrict}, ${booking.preferredState}`
                              : `${booking.preferredState} • ${booking.currentQualification}`)}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-semibold text-navy tabular-nums flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                          {booking.preferredDate}
                        </p>
                        <p className="text-xs text-slate mt-0.5">
                          {booking.preferredDistrict || booking.currentQualification}
                        </p>
                      </td>
                      <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                        <AdminSelect
                          size="sm"
                          value={booking.status}
                          onChange={(e) => updateBooking(booking.id, { status: e.target.value })}
                          ariaLabel={`Update status for ${booking.studentName}`}
                          wrapperClassName="w-[134px]"
                        >
                          {BOOKING_STATUSES.filter((s) => s !== 'All').map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </AdminSelect>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-soft px-2.5 py-1.5 text-xs font-bold text-teal group-hover:bg-teal group-hover:text-white transition-colors">
                          Open
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <AdminTablePagination
            totalItems={filteredBookings.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            itemLabel="bookings"
          />
        </>
      )}
    </div>
  );
}
