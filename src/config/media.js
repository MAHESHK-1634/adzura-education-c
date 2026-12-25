import campusBuildingImg from '../assets/images/campus-building.jpg';
import heroStudentsImg from '../assets/images/hero-students.jpg';
import studyLibraryImg from '../assets/images/study-library.jpg';
import { sanitizeImageUrl } from '../utils/security';

export const CAMPUS_IMAGE_PRESETS = [
  { key: 'engineering', label: 'Campus Building (Engineering)', src: campusBuildingImg, alt: 'University engineering campus main academic building' },
  { key: 'hero', label: 'Students on Campus', src: heroStudentsImg, alt: 'Indian college students discussing higher education choices on campus' },
  { key: 'library', label: 'Library & Classrooms (Arts / Medical)', src: studyLibraryImg, alt: 'Students studying together in a higher education library environment' },
];

export const CAMPUS_PRESET_SRC_MAP = {
  engineering: campusBuildingImg,
  hero: heroStudentsImg,
  library: studyLibraryImg,
};

export function optimizeCloudinaryUrl(url) {
  const cleanUrl = sanitizeImageUrl(url);
  if (!cleanUrl) return '';
  if (
    cleanUrl.includes('res.cloudinary.com/') &&
    cleanUrl.includes('/image/upload/') &&
    !cleanUrl.includes('/image/upload/f_auto')
  ) {
    return cleanUrl.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
  }
  return cleanUrl;
}

export function resolveMediaUrl(asset) {
  if (!asset) return campusBuildingImg;
  if (typeof asset === 'string') {
    return optimizeCloudinaryUrl(asset) || campusBuildingImg;
  }
  if (asset.url) {
    const cleanUrl = optimizeCloudinaryUrl(asset.url);
    if (cleanUrl) return cleanUrl;
  }
  if (asset.presetKey && CAMPUS_PRESET_SRC_MAP[asset.presetKey]) {
    return CAMPUS_PRESET_SRC_MAP[asset.presetKey];
  }
  if (asset.localFallback) {
    return optimizeCloudinaryUrl(asset.localFallback) || asset.localFallback;
  }
  return campusBuildingImg;
}

export function getResponsiveMediaProps(asset) {
  return {
    src: resolveMediaUrl(asset),
    sizes: '100vw',
  };
}

export const MEDIA_ASSETS = {
  heroCampus: {
    localFallback: heroStudentsImg,
    alt: 'Indian college students discussing higher education choices on campus',
  },
  heroCounselling: {
    localFallback: studyLibraryImg,
    alt: 'Students reviewing textbooks and academic plans together in a university library',
  },
  aboutCampus: {
    localFallback: campusBuildingImg,
    alt: 'Modern Indian university campus architecture surrounded by greenery',
  },
  studyLibrary: {
    localFallback: studyLibraryImg,
    alt: 'Students studying together in a higher education library environment',
  },
  counsellorPortrait: {
    localFallback: '',
    url: '',
    alt: 'Vijay, M.Sc., B.Ed. — Educational Counsellor at Adzura Educational Service',
  },
};
