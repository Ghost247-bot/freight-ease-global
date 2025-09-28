import { useEffect } from 'react';

const TawkTo: React.FC = () => {
  useEffect(() => {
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
      // Optional: Customize the chat widget
      if (window.Tawk_API) {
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

        // Set visitor information if available
        window.Tawk_API.setAttributes({
          name: 'FreightEase Visitor',
          email: '',
        }, (error: any) => {
          if (error) {
            console.log('Tawk.to error:', error);
          }
        });

        // Optional: Add custom styling to match FreightEase theme
        window.Tawk_API.onLoad = () => {
          // You can add custom CSS here if needed
        };
      }
    };

    // Cleanup function to remove script when component unmounts
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      
      // Clean up Tawk.to if it exists
      if (window.Tawk_API) {
        window.Tawk_API.hideWidget();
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