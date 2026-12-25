import campusBuildingImg from '../assets/images/campus-building.jpg';
import heroStudentsImg from '../assets/images/hero-students.jpg';
import studyLibraryImg from '../assets/images/study-library.jpg';
import { sanitizeImageUrl } from '../utils/security';

/**
 * Central image and media configuration.
 * Uses local bundled assets and configurable URLs, structured so every asset key
 * can be swapped to a Cloudinary publicId or CDN URL when backend media
 * management is integrated.
 */

export const CLOUDINARY_CONFIG = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  baseFolder: 'adzura-educational-service',
  defaultTransform: 'f_auto,q_auto',
};

export function resolveMediaUrl(asset, width) {
  if (!asset) return '';
  if (CLOUDINARY_CONFIG.cloudName && asset.cloudinaryPublicId) {
    const transform = width
      ? `${CLOUDINARY_CONFIG.defaultTransform},w_${width},c_fill`
      : CLOUDINARY_CONFIG.defaultTransform;
    return `https://res.cloudinary.com/${CLOUDINARY_CONFIG.cloudName}/image/upload/${transform}/${asset.cloudinaryPublicId}`;
  }
  const fallback = asset.localFallback || sanitizeImageUrl(asset.url) || '';
  return fallback;
}

export function getResponsiveMediaProps(
  asset,
  widths = [640, 960, 1280, 1600],
  sizes = '100vw'
) {
  const src = resolveMediaUrl(asset, 1280);
  if (CLOUDINARY_CONFIG.cloudName && asset?.cloudinaryPublicId) {
    const srcSet = widths
      .map((w) => `${resolveMediaUrl(asset, w)} ${w}w`)
      .join(', ');
    return { src, srcSet, sizes };
  }
  return { src, sizes };
}

export const MEDIA_ASSETS = {
  heroCampus: {
    cloudinaryPublicId: 'adzura/hero/campus-students',
    localFallback: heroStudentsImg,
    alt: 'Indian college students discussing higher education choices on campus',
    category: 'Indian college students',
  },
  heroCounselling: {
    cloudinaryPublicId: 'adzura/hero/academic-counselling',
    localFallback: studyLibraryImg,
    alt: 'Students reviewing textbooks and academic plans together in a university library',
    category: 'Students studying together',
  },
  aboutCampus: {
    cloudinaryPublicId: 'adzura/about/university-campus',
    localFallback: campusBuildingImg,
    alt: 'Modern Indian university campus architecture surrounded by greenery',
    category: 'University campuses',
  },
  studyLibrary: {
    cloudinaryPublicId: 'adzura/about/study-library',
    localFallback: studyLibraryImg,
    alt: 'Students studying together in a higher education library environment',
    category: 'Classroom environments',
  },
  counsellorPortrait: {
    cloudinaryPublicId: 'adzura/team/vijay-counsellor',
    localFallback: '',
    url: '',
    alt: 'Vijay, M.Sc., B.Ed. — Educational Counsellor at Adzura Educational Service',
    category: 'Professional counsellor portraits',
  },
  colleges: {
    engineeringCampus: {
      cloudinaryPublicId: 'adzura/colleges/engineering-campus',
      localFallback: campusBuildingImg,
      alt: 'University engineering campus main academic building',
    },
    medicalCampus: {
      cloudinaryPublicId: 'adzura/colleges/medical-campus',
      localFallback: studyLibraryImg,
      alt: 'Students studying healthcare and science subjects',
    },
    artsScienceCampus: {
      cloudinaryPublicId: 'adzura/colleges/arts-science-campus',
      localFallback: studyLibraryImg,
      alt: 'Students studying in a college library and classroom',
    },
    managementCampus: {
      cloudinaryPublicId: 'adzura/colleges/management-campus',
      localFallback: heroStudentsImg,
      alt: 'Students discussing management and business studies',
    },
    polytechnicCampus: {
      cloudinaryPublicId: 'adzura/colleges/polytechnic-campus',
      localFallback: campusBuildingImg,
      alt: 'Technical campus building and engineering learning environment',
    },
    lawCampus: {
      cloudinaryPublicId: 'adzura/colleges/law-campus',
      localFallback: studyLibraryImg,
      alt: 'Academic library and legal reference environment',
    },
  },
};
