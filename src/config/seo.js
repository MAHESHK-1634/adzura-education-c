export const SITE_URL = 'https://www.adzuraeducationalservice.in';
export const SITE_NAME = 'Adzura Educational Service';
export const DEFAULT_TITLE = `${SITE_NAME} | College Admission Guidance & Counsellor Vijay, M.Sc., B.Ed.`;
export const DEFAULT_DESCRIPTION =
  'Adzura Educational Service (Since 2021) — Led by Educational Counsellor Vijay, M.Sc., B.Ed. (+91 91599 40109 / +91 97904 60109). Admission guidance for Engineering (TNEA), MBA, Law, Agriculture, Arts & Science, and Paramedical.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/adzura-logo.jpg`;

export function buildCanonicalUrl(pathname = '/') {
  const cleanPath = String(pathname || '/').split('?')[0].split('#')[0];
  if (!cleanPath || cleanPath === '/') {
    return `${SITE_URL}/`;
  }
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}
