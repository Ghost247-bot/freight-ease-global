// Global error handler to suppress 403 errors from Supabase auth endpoints
export const setupErrorSuppression = () => {
  // Override console.error to filter out 403 errors from Supabase auth
  const originalConsoleError = console.error;
  
  console.error = (...args: any[]) => {
    const message = args.join(' ');
    
    // Suppress 403 errors from Supabase auth endpoints
    if (
      message.includes('403') && 
      (message.includes('supabase.co/auth/v1/logout') || 
       message.includes('Failed to load resource') ||
       message.includes('qlgicgmvvngkqticzffq.supabase.co') ||
       message.includes('POST https://qlgicgmvvngkqticzffq.supabase.co/auth/v1/logout'))
    ) {
      // Log to console with a different level to avoid showing as error
      console.warn('Supabase auth 403 error suppressed:', ...args);
      return;
    }
    
    // Call original console.error for other errors
    originalConsoleError.apply(console, args);
  };
  
  // Also handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    const error = event.reason;
    if (
      error && 
      typeof error === 'object' && 
      (error.message?.includes('403') || error.status === 403) &&
      (error.url?.includes('supabase.co/auth/v1/logout') || 
       error.url?.includes('supabase.co/auth/v1/') ||
       error.url?.includes('qlgicgmvvngkqticzffq.supabase.co'))
    ) {
      console.warn('Supabase auth 403 error suppressed:', error);
      event.preventDefault();
    }
  });
  
  // Intercept fetch requests to handle 403 errors
  const originalFetch = window.fetch;
  window.fetch = async (...args) => {
    try {
      const response = await originalFetch(...args);
      
      // Check if it's a 403 error from Supabase auth
      if (response.status === 403 && 
          (response.url?.includes('supabase.co/auth/v1/logout') || 
           response.url?.includes('qlgicgmvvngkqticzffq.supabase.co/auth/v1/logout') ||
           response.url?.includes('scope=global'))) {
        console.warn('Supabase auth 403 error intercepted and suppressed');
        // Return a mock successful response to prevent the error from propagating
        return new Response(JSON.stringify({}), {
          status: 200,
          statusText: 'OK',
          headers: response.headers
        });
      }
      
      return response;
    } catch (error) {
      // If it's a 403 error from Supabase auth, suppress it
      if (error && typeof error === 'object' && 
          (error.message?.includes('403') || error.status === 403) &&
          (error.url?.includes('supabase.co/auth/v1/logout') || 
           error.url?.includes('qlgicgmvvngkqticzffq.supabase.co/auth/v1/logout') ||
           error.url?.includes('scope=global'))) {
        console.warn('Supabase auth 403 error intercepted and suppressed');
        return new Response(JSON.stringify({}), {
          status: 200,
          statusText: 'OK'
        });
      }
      throw error;
    }
  };
};

// Initialize error suppression
setupErrorSuppression();
