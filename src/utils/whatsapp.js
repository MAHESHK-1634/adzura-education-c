const DEFAULT_WHATSAPP_NUMBER = '+91 91599 40109';

/**
 * Normalizes a phone string into international digits without '+' for wa.me links.
 * Defaults to the primary confirmed Adzura WhatsApp number when missing.
 */
export function formatWhatsAppDigits(phone) {
  const rawDigits = String(phone || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');
  if (!rawDigits) {
    return String(DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');
  }
  if (rawDigits.length === 10) {
    return `91${rawDigits}`;
  }
  return rawDigits;
}

export function buildWhatsAppChatUrl(phone, message) {
  const digits = formatWhatsAppDigits(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildContactWhatsAppNotification(formData) {
  const lines = [
    '*New Website Enquiry - Adzura Educational Service*',
    '',
    `*Name:* ${String(formData.fullName || '').trim()}`,
    `*Mobile:* ${String(formData.mobileNumber || '').trim()}`,
    `*Email:* ${String(formData.email || '').trim()}`,
    `*Course Interest:* ${String(formData.courseInterest || '').trim()}`,
    '*Message:*',
    String(formData.message || '').trim(),
  ];
  return lines.join('\n');
}

export function buildBookingWhatsAppNotification(formData) {
  const lines = [
    '*New Counselling Request - Adzura Educational Service*',
    '',
    `*Student Name:* ${String(formData.studentName || '').trim()}`,
    `*Native City:* ${String(formData.nativeCity || '').trim()}`,
    `*Mobile:* ${String(formData.mobileNumber || '').trim()}`,
    `*Email:* ${String(formData.email || '').trim()}`,
    `*Qualification:* ${String(formData.currentQualification || '').trim()}`,
  ];

  if (formData.preferredCollege?.trim()) {
    lines.push(`*Preferred College:* ${formData.preferredCollege.trim()}`);
  }
  if (formData.preferredDistrict?.trim()) {
    lines.push(`*College District:* ${formData.preferredDistrict.trim()}`);
  }

  lines.push(`*Preferred Course:* ${String(formData.preferredCourse || '').trim()}`);
  lines.push(`*Preferred State:* ${String(formData.preferredState || '').trim()}`);
  lines.push(`*Counselling Date:* ${String(formData.preferredDate || '').trim()}`);
  lines.push('*Purpose:*');
  lines.push(String(formData.purpose || '').trim());

  return lines.join('\n');
}

export function openWhatsAppNotification(url) {
  if (typeof window === 'undefined') {
    return { opened: false, url };
  }
  try {
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    return { opened: Boolean(popup), url };
  } catch {
    return { opened: false, url };
  }
}
