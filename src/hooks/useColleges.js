import { useEffect, useState } from 'react';
import { subscribeColleges } from '../services/firebaseService';

export function useColleges() {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeColleges(
      (items) => {
        setColleges(items);
        setLoading(false);
        setError('');
      },
      (err) => {
        setError(err?.message || 'Unable to load college listings.');
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { colleges, loading, error };
}
