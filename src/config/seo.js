export const SITE_URL = 'https://www.adzuraeducationalservice.in';
export const SITE_NAME = 'Adzura Educational Service';
export const DEFAULT_TITLE = `${SITE_NAME} | College Admission Guidance & Consultancy`;
export const DEFAULT_DESCRIPTION =
  'Adzura Educational Service helps Class 12 students and parents explore colleges, understand admission procedures, calculate TNEA engineering cutoffs, and connect with educational counsellors.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/adzura-logo.jpg`;

export function buildCanonicalUrl(pathname = '/') {
  const cleanPath = String(pathname || '/').split('?')[0].split('#')[0];
  if (!cleanPath || cleanPath === '/') {
    return `${SITE_URL}/`;
  }
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}
