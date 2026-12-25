import { useEffect } from 'react';

const DEFAULT_TITLE = 'Adzura Educational Service | College Admission Guidance';
const DEFAULT_DESCRIPTION =
  'Adzura Educational Service helps Class 12 students and parents explore colleges, understand admission procedures, calculate TNEA engineering cutoffs, and connect with educational counsellors.';

export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | Adzura Educational Service` : DEFAULT_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description || DEFAULT_DESCRIPTION);
    }
  }, [title, description]);
}
