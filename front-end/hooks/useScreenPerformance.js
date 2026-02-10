import { useEffect } from 'react';
import * as Sentry from 'sentry-expo';

export const useScreenPerformance = (screenName) => {
  useEffect(() => {
    const start = Date.now();

    return () => {
      const loadTime = Date.now() - start;

      if (loadTime > 2000) {
        Sentry.Native.captureMessage(`Slow screen load: ${screenName}`, {
          level: 'warning',
          extra: { loadTime },
        });
      }
    };
  }, [screenName]);
};