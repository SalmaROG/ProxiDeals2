import { useEffect, useState } from 'react';
import * as Sentry from 'sentry-expo';

//Variables globales pour mesurer le TTI une seule fois
let APP_START_TIME = Date.now();
let IS_INTERACTIVE = false;
let TTI_VALUE = null;

export const useAppStartTime = () => {
  const [tti, setTTI] = useState(null);

  useEffect(() => {
    //Mesurer le TTI seulement au premier rendu
    if (!IS_INTERACTIVE) {
      const interactiveTime = Date.now();
      const ttiMs = interactiveTime - APP_START_TIME;
      TTI_VALUE = ttiMs;
      IS_INTERACTIVE = true;
      
      setTTI(ttiMs);
      
      //Log vers Sentry si > 2 secondes
      if (ttiMs > 2000) {
        Sentry.Native.captureMessage('Slow TTI detected', {
          level: 'warning',
          extra: { tti: ttiMs },
        });
      }
      
      console.log(`TTI (Time To Interactive): ${ttiMs}ms`);
    }
  }, []);

  return TTI_VALUE || tti;
};