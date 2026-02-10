import * as Sentry from 'sentry-expo';


Sentry.init({
  dsn: 'https://0f56d9aa35f96856db10eec7cb32fcc9@o4510795437899776.ingest.us.sentry.io/4510795441831936',
  enableInExpoDevelopment: false,
  debug: __DEV__,
  environment: __DEV__ ? 'development' : 'production',
  tracesSampleRate: __DEV__ ? 0 : 1.0,
});


const safeSentry = {
  Native: {
    setUser: (...args) => {
      try {
        if (Sentry?.Native?.setUser) {
          return Sentry.Native.setUser(...args);
        }
        if (__DEV__) console.log('[DEV] Sentry.setUser:', args[0]);
      } catch (e) {
        console.error('Sentry.setUser error:', e.message);
      }
    },
    
    addBreadcrumb: (...args) => {
      try {
        if (Sentry?.Native?.addBreadcrumb) {
          return Sentry.Native.addBreadcrumb(...args);
        }
        if (__DEV__) console.log('[DEV] Sentry.addBreadcrumb:', args[0]);
      } catch (e) {
        console.error('Sentry.addBreadcrumb error:', e.message);
      }
    },
    
    captureMessage: (...args) => {
      try {
        if (Sentry?.Native?.captureMessage) {
          return Sentry.Native.captureMessage(...args);
        }
        if (__DEV__) console.log('[DEV] Sentry.captureMessage:', args[0]);
      } catch (e) {
        console.error('Sentry.captureMessage error:', e.message);
      }
    },
    
    captureException: (...args) => {
      try {
        if (Sentry?.Native?.captureException) {
          return Sentry.Native.captureException(...args);
        }
        if (__DEV__) console.error('[DEV] Sentry.captureException:', args[0]);
      } catch (e) {
        console.error('Sentry.captureException error:', e.message);
      }
    },
  },
};


export default safeSentry;