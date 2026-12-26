import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ChevronRight,
  MessageSquare,
  Phone,
  Plus,
  Settings,
  UserCheck,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { GmailIcon } from '../../components/common/GmailIcon';
import { STREAMS } from '../../data/courses';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { AdminPageHeader } from '../components/AdminPageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useAdminData } from '../context/AdminContext';

export function AdminDashboard() {
  useDocumentMeta({
    title: 'Admin Dashboard',
    description: 'Overview of Adzura Educational Service bookings, enquiries, colleges, and consultancy profile.',
  });

  const navigate = useNavigate();
  const { bookings, enquiries, colleges, companyInfo } = useAdminData();

  const pendingBookings = bookings.filter((b) => b.status === 'Pending').length;
  const scheduledBookings = bookings.filter((b) => b.status === 'Scheduled').length;
  const completedBookings = bookings.filter((b) => b.status === 'Completed').length;
  const unreadEnquiries = enquiries.filter((e) => e.status === 'Unread').length;

  const stats = [
    {
      label: 'Counselling Bookings',
      value: bookings.length,
      sub: `${pendingBookings} pending review`,
      icon: CalendarCheck2,
      to: '/admin/bookings',
      iconClass: 'bg-teal-soft text-teal',
      borderClass: 'border-t-4 border-t-teal',
    },
    {
      label: 'Scheduled Sessions',
      value: scheduledBookings,
      sub: `${completedBookings} completed`,
      icon: CheckCircle2,
      to: '/admin/bookings',
      iconClass: 'bg-teal-soft text-teal',
      borderClass: 'border-t-4 border-t-navy',
    },
    {
      label: 'Contact Enquiries',
      value: enquiries.length,
      sub: `${unreadEnquiries} unread`,
      icon: MessageSquare,
      to: '/admin/enquiries',
      iconClass: 'bg-[#FEF7E6] text-[#9A6700]',
      borderClass: 'border-t-4 border-t-[#F5B942]',
    },
    {
      label: 'Listed Colleges',
      value: colleges.length,
      sub: `${STREAMS.length} academic streams`,
      icon: Building2,
      to: '/admin/colleges',
      iconClass: 'bg-navy text-[#F5B942]',
      borderClass: 'border-t-4 border-t-navy',
    },
  ];

  const streamBreakdown = STREAMS.map((streamName) => ({
    name: streamName,
    count: colleges.filter((c) => c.stream === streamName).length,
  }));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Overview"
        title="Consultancy Dashboard"
        description={`Track counselling bookings, student enquiries, and college listings for ${companyInfo.name}.`}
        actions={
          <>
            <Button to="/admin/colleges/new" variant="outline" size="sm">
              <Plus className="h-4 w-4 text-teal" aria-hidden="true" />
              Add College
            </Button>
            <Button to="/admin/bookings/new" variant="primary" size="sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              New Booking
            </Button>
          </>
        }
      />

      {/* Executive KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className={`group rounded-2xl border border-border ${stat.borderClass} bg-surface p-4 sm:p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3`}
            >
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold text-slate line-clamp-2 sm:truncate">
                  {stat.label}
                </p>
                <p className="mt-1 sm:mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-navy tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs font-medium text-teal">
                  {stat.sub}
                </p>
              </div>
              <span
                className={`inline-flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${stat.iconClass}`}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Recent Counselling Requests (Clickable Rows -> Full Page Detail) */}
        <section className="xl:col-span-7 rounded-2xl border border-border bg-surface shadow-card overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border">
            <div>
              <h2 className="font-heading text-base font-extrabold text-navy">
                Recent Counselling Bookings
              </h2>
              <p className="text-xs text-slate">Select any booking to view complete details</p>
            </div>
            <Link
              to="/admin/bookings"
              className="text-xs font-bold text-teal hover:text-navy inline-flex items-center gap-1"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {bookings.length === 0 ? (
              <p className="px-5 py-8 text-center text-xs sm:text-sm text-slate">
                No counselling bookings yet. New student requests will appear here live.
              </p>
            ) : (
              bookings.slice(0, 4).map((booking) => (
                <div
                  key={booking.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/admin/bookings/${booking.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/admin/bookings/${booking.id}`);
                    }
                  }}
                  className="px-5 py-4 flex items-center justify-between gap-3 hover:bg-ivory transition-colors cursor-pointer group"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-heading text-sm font-bold text-navy group-hover:text-teal transition-colors truncate">
                        {booking.studentName}
                      </p>
                      <StatusBadge status={booking.status} />
                    </div>
                    <p className="mt-1 text-xs text-slate">
                      {booking.preferredCourse} • {booking.preferredState} •{' '}
                      <span className="tabular-nums">{booking.preferredDate}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${booking.mobileNumber.replace(/\s+/g, '')}`}
                      onClick={(e) => e.stopPropagation()}
                      className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border bg-soft px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                      {booking.mobileNumber}
                    </a>
                    <ChevronRight
                      className="h-4 w-4 text-slate group-hover:text-teal group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Right Column: Stream Summary & Counsellor Contact Card */}
        <div className="xl:col-span-5 space-y-6">
          <section className="rounded-2xl border border-border bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
              <h2 className="font-heading text-base font-extrabold text-navy flex items-center gap-2">
                <Building2 className="h-4 w-4 text-teal" aria-hidden="true" />
                Colleges by Stream
              </h2>
              <Link to="/admin/colleges" className="text-xs font-bold text-teal hover:text-navy">
                Open Directory
              </Link>
            </div>
            <div className="mt-4 space-y-2.5">
              {streamBreakdown.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-navy">
                    <span>{item.name}</span>
                    <span className="tabular-nums text-teal">{item.count}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-soft overflow-hidden">
                    <div
                      className="h-full rounded-full bg-teal transition-all duration-300"
                      style={{
                        width: `${colleges.length ? Math.max((item.count / colleges.length) * 100, 8) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-navy p-5 text-white shadow-card space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading text-base font-extrabold text-white flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
                Counsellor Details
              </h2>
              <Link
                to="/admin/settings"
                className="text-xs font-semibold text-[#F5B942] hover:underline inline-flex items-center gap-1"
              >
                <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                Edit
              </Link>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-bold text-white text-sm">{companyInfo.counsellor.displayName}</p>
              <p className="flex items-center gap-2 text-footer-text tabular-nums">
                <Phone className="h-3.5 w-3.5 text-[#F5B942] shrink-0" aria-hidden="true" />
                <span>
                  {companyInfo.contacts.primaryPhone} / {companyInfo.contacts.secondaryPhone}
                </span>
              </p>
              <p className="flex items-center gap-2 text-footer-text break-all">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white p-0.5">
                  <GmailIcon className="h-full w-full" />
                </span>
                <span>{companyInfo.contacts.email}</span>
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Recent Contact Enquiries (Clickable Cards -> Full Page Detail) */}
      <section className="rounded-2xl border border-border bg-surface shadow-card overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border">
          <div>
            <h2 className="font-heading text-base font-extrabold text-navy">
              Recent Contact Enquiries
            </h2>
            <p className="text-xs text-slate">Click any message to open full details</p>
          </div>
          <Link
            to="/admin/enquiries"
            className="text-xs font-bold text-teal hover:text-navy inline-flex items-center gap-1"
          >
            Open Inbox
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {enquiries.length === 0 ? (
          <p className="px-5 py-8 text-center text-xs sm:text-sm text-slate">
            No contact enquiries yet. Messages sent via Contact Us will appear here live.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            {enquiries.slice(0, 3).map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/admin/enquiries/${item.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/admin/enquiries/${item.id}`);
                  }
                }}
                className="p-5 space-y-2.5 hover:bg-ivory transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-heading text-sm font-bold text-navy group-hover:text-teal transition-colors truncate">
                    {item.fullName}
                  </p>
                  <StatusBadge status={item.status} />
                </div>
                <p className="text-xs font-semibold text-teal">{item.courseInterest}</p>
                <p className="text-xs text-slate line-clamp-2 leading-relaxed">{item.message}</p>
                <p className="text-[11px] text-slate-light tabular-nums">{item.createdAt}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
