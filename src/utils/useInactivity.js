import { useState, useEffect, useCallback } from 'react';

const useInactivity = (timeout = 600000, onInactivity = () => {}) => {
  const [isInactive, setIsInactive] = useState(false);
  let timeoutId;
  const resetTimer = useCallback(() => {
    setIsInactive(false);
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      setIsInactive(true);
      onInactivity();
    }, timeout);
  }, [timeout, onInactivity]);

  useEffect(() => {
    let timeoutId;

    const handleActivity = () => resetTimer();

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keypress', handleActivity);
    window.addEventListener('scroll', handleActivity);
    window.addEventListener('click', handleActivity);

    resetTimer();

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keypress', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('click', handleActivity);
      clearTimeout(timeoutId);
    };
  }, [resetTimer]);

  return { isInactive };
};

export default useInactivity;
