import { useEffect, useState } from 'react';
import { COMPANY_INFO } from '../data/company';
import { subscribeCompanySettings } from '../services/firebaseService';

export function useCompanyInfo() {
  const [companyInfo, setCompanyInfo] = useState(COMPANY_INFO);

  useEffect(() => {
    const unsubscribe = subscribeCompanySettings((data) => {
      setCompanyInfo(data);
    });
    return () => unsubscribe();
  }, []);

  return companyInfo;
}
