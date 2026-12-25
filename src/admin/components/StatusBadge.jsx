const STATUS_STYLES = {
  Pending: 'bg-[#FEF7E6] text-[#9A6700] border-[#F3DFB1]',
  Unread: 'bg-[#FEF7E6] text-[#9A6700] border-[#F3DFB1]',
  Scheduled: 'bg-[#EEF7F7] text-[#087F8C] border-[#CBE5E7]',
  'Followed Up': 'bg-[#EEF7F7] text-[#087F8C] border-[#CBE5E7]',
  Completed: 'bg-[#ECFDF3] text-[#027A48] border-[#ABEFC6]',
  Archived: 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]',
  Cancelled: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
};

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Archived;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide whitespace-nowrap ${style}`}
    >
      {status}
    </span>
  );
}
