import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';
import { GmailIcon } from '../../components/common/GmailIcon';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  AdminSearchInput,
  AdminSelect,
  AdminTablePagination,
} from '../components/AdminControls';
import { AdminPageHeader } from '../components/AdminPageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useAdminData } from '../context/AdminContext';

const ENQUIRY_STATUSES = ['All', 'Unread', 'Followed Up', 'Archived'];

export function AdminEnquiries() {
  useDocumentMeta({
    title: 'Contact Enquiries',
    description: 'Review Contact Us enquiries in Adzura Admin Portal.',
  });

  const navigate = useNavigate();
  const { enquiries, updateEnquiry } = useAdminData();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredEnquiries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.courseInterest.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [enquiries, search, statusFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, pageSize]);

  const paginatedEnquiries = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredEnquiries.slice(start, start + pageSize);
  }, [filteredEnquiries, currentPage, pageSize]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Inbox"
        title="Contact Enquiries"
        description="Click any enquiry row to read the full student message, reply directly, and record follow-up notes."
      />

      {/* Search & Status Tabs */}
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        <AdminSearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search name, course interest, or message..."
          ariaLabel="Search contact enquiries"
          className="flex-1 max-w-md"
        />

        <div className="flex flex-wrap gap-1.5">
          {ENQUIRY_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors ${
                statusFilter === status
                  ? 'bg-[#0F1F3D] text-[#F5B942] shadow-xs'
                  : 'bg-ivory border border-border text-slate hover:border-teal/40 hover:text-navy'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filteredEnquiries.length === 0 ? (
        <EmptyState
          title="No Matching Enquiries"
          description="No contact messages match the selected status or keyword."
          actionLabel="Show All Enquiries"
          onAction={() => {
            setSearch('');
            setStatusFilter('All');
          }}
        />
      ) : (
        <>
          {/* Mobile Clickable Cards */}
          <div className="md:hidden space-y-3">
            {paginatedEnquiries.map((item, idx) => (
              <article
                key={item.id}
                onClick={() => navigate(`/admin/enquiries/${item.id}`)}
                className="rounded-2xl border border-border border-l-4 border-l-[#F5B942] bg-surface p-4 shadow-card hover:border-teal/40 transition-all space-y-2.5 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate tabular-nums">
                      #{(currentPage - 1) * pageSize + idx + 1}
                    </span>
                    <h2 className="font-heading text-base font-extrabold text-navy truncate">
                      {item.fullName}
                    </h2>
                    <p className="text-xs font-semibold text-teal mt-0.5">
                      {item.courseInterest}
                    </p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <p className="text-xs text-slate line-clamp-2 leading-relaxed">{item.message}</p>

                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  <span className="text-slate-light tabular-nums">{item.createdAt}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-teal">
                    Open Message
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
                    <th className="py-4 px-4">Sender &amp; Contact</th>
                    <th className="py-4 px-4">Course Interest</th>
                    <th className="py-4 px-4">Message Preview</th>
                    <th className="py-4 px-4">Status</th>
                    <th className="py-4 px-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {paginatedEnquiries.map((item, idx) => (
                    <tr
                      key={item.id}
                      onClick={() => navigate(`/admin/enquiries/${item.id}`)}
                      className="even:bg-[#F8FAFC] hover:bg-[#EEF7F7]/85 transition-colors cursor-pointer group"
                    >
                      <td className="py-4 px-4 text-xs font-bold text-slate tabular-nums">
                        {(currentPage - 1) * pageSize + idx + 1}
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-heading font-bold text-navy group-hover:text-teal transition-colors">
                          {item.fullName}
                        </p>
                        <p className="text-xs text-slate mt-0.5 tabular-nums flex items-center gap-2">
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3 w-3 text-teal" aria-hidden="true" />
                            {item.mobileNumber}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <GmailIcon className="h-3 w-3 shrink-0" />
                            {item.email}
                          </span>
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <span className="rounded-full bg-teal-soft border border-[#CBE5E7] px-2.5 py-1 text-xs font-bold text-teal">
                          {item.courseInterest}
                        </span>
                        <p className="text-[11px] text-slate-light mt-1 tabular-nums">
                          {item.createdAt}
                        </p>
                      </td>
                      <td className="py-4 px-4 max-w-md">
                        <p className="text-xs text-slate line-clamp-2 leading-relaxed">
                          {item.message}
                        </p>
                      </td>
                      <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                        <AdminSelect
                          size="sm"
                          value={item.status}
                          onChange={(e) => updateEnquiry(item.id, { status: e.target.value })}
                          ariaLabel={`Change status for ${item.fullName}`}
                          wrapperClassName="w-[140px]"
                        >
                          {ENQUIRY_STATUSES.filter((s) => s !== 'All').map((st) => (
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
            totalItems={filteredEnquiries.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            itemLabel="enquiries"
          />
        </>
      )}
    </div>
  );
}
