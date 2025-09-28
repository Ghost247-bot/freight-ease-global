import { useEffect } from 'react';

const TawkTo: React.FC = () => {
  useEffect(() => {
    // Check if Tawk.to is already loaded to prevent duplicate loading
    if (document.querySelector('script[src*="embed.tawk.to"]')) {
      console.log('Tawk.to script already exists, skipping initialization');
      return;
    }

    // Initialize Tawk.to API
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    
    // Tawk.to Live Chat Integration
    const script = document.createElement('script');
    const firstScript = document.getElementsByTagName('script')[0];
    
    script.async = true;
    script.src = 'https://embed.tawk.to/68a5ed32dbd680192318d3bd/1j342d6sq';
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    
    // Insert script before the first script tag
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
    
    // Initialize Tawk.to when script loads
    script.onload = () => {
      console.log('Tawk.to script loaded successfully');
      
      // Wait for Tawk.to to be fully loaded before configuring
      let retryCount = 0;
      const maxRetries = 50; // Maximum 5 seconds of retries
      
      const initializeTawk = () => {
        if (window.Tawk_API && typeof window.Tawk_API.setAttributes === 'function') {
          console.log('Tawk.to API is ready, initializing...');
          
          // Optional: Customize the chat widget
          try {
            window.Tawk_API.customStyle = {
              visibility: {
                desktop: {
                  position: 'br', // bottom-right
                  xOffset: 20,
                  yOffset: 20,
                },
                mobile: {
                  position: 'br',
                  xOffset: 10,
                  yOffset: 10,
                }
              }
            };
          } catch (error) {
            console.log('Tawk.to customStyle failed:', error);
          }

          // Set visitor information if available
          try {
            window.Tawk_API.setAttributes({
              name: 'FreightEase Visitor',
              email: '',
            }, (error: any) => {
              if (error) {
                console.log('Tawk.to setAttributes error:', error);
              } else {
                console.log('Tawk.to visitor attributes set successfully');
              }
            });
          } catch (error) {
            console.log('Tawk.to setAttributes failed:', error);
          }

          // Optional: Add custom styling to match FreightEase theme
          try {
            if (typeof window.Tawk_API.onLoad === 'function') {
              window.Tawk_API.onLoad = () => {
                console.log('Tawk.to widget loaded');
                // You can add custom CSS here if needed
              };
            }
          } catch (error) {
            console.log('Tawk.to onLoad setup failed:', error);
          }
        } else if (retryCount < maxRetries) {
          // If Tawk_API is not ready, try again after a short delay
          retryCount++;
          setTimeout(initializeTawk, 100);
        } else {
          console.warn('Tawk.to API failed to initialize after maximum retries');
        }
      };

      // Start the initialization process
      initializeTawk();
    };

    // Handle script loading errors
    script.onerror = (error) => {
      console.error('Failed to load Tawk.to script:', error);
    };

    // Cleanup function to remove script when component unmounts
    return () => {
      try {
        // Remove the script element
        if (script && script.parentNode) {
          script.parentNode.removeChild(script);
        }
        
        // Clean up Tawk.to if it exists
        if (window.Tawk_API) {
          try {
            if (typeof window.Tawk_API.hideWidget === 'function') {
              window.Tawk_API.hideWidget();
            }
          } catch (error) {
            console.log('Tawk.to hideWidget failed:', error);
          }
        }
      } catch (error) {
        console.log('Tawk.to cleanup failed:', error);
      }
    };
  }, []);

  return null; // This component doesn't render anything visible
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    Tawk_API?: any;
    Tawk_LoadStart?: Date;
  }
}

export default TawkTo;