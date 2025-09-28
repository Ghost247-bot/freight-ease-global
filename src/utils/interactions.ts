// Utility functions for handling common user interactions

export const handlePhoneCall = (phoneNumber: string) => {
  if (typeof window !== 'undefined') {
    window.open(`tel:${phoneNumber}`, '_self');
  }
};

export const handleEmailClick = (email: string, subject?: string, body?: string) => {
  if (typeof window !== 'undefined') {
    let mailtoLink = `mailto:${email}`;
    const params = [];
    
    if (subject) {
      params.push(`subject=${encodeURIComponent(subject)}`);
    }
    
    if (body) {
      params.push(`body=${encodeURIComponent(body)}`);
    }
    
    if (params.length > 0) {
      mailtoLink += `?${params.join('&')}`;
    }
    
    window.open(mailtoLink, '_self');
  }
};

export const handleSocialMediaClick = (platform: string, handle?: string) => {
  const socialUrls = {
    facebook: 'https://facebook.com/FreightEase',
    twitter: 'https://twitter.com/FreightEase',
    linkedin: 'https://linkedin.com/company/FreightEase',
    instagram: 'https://instagram.com/FreightEase',
    youtube: 'https://youtube.com/@FreightEase'
  };

  const url = handle ? `${socialUrls[platform as keyof typeof socialUrls]}/${handle}` : socialUrls[platform as keyof typeof socialUrls];
  
  if (typeof window !== 'undefined' && url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

export const handleDownloadFile = (fileUrl: string, fileName: string) => {
  if (typeof window !== 'undefined') {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const handleChatSupport = () => {
  // In a real app, this would open a chat widget or redirect to support
  if (typeof window !== 'undefined') {
    // For demo purposes, show an alert
    alert('Live chat support would open here. For now, please contact us at support@FreightEase.com');
  }
};

export const handleScheduleMeeting = (service?: string) => {
  // In a real app, this would open a calendar booking widget
  if (typeof window !== 'undefined') {
    // For demo purposes, redirect to contact page
    window.location.href = '/support/contact-us';
  }
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  if (typeof window !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('Failed to copy text: ', err);
      return false;
    }
  }
  return false;
};

export const shareContent = async (title: string, text: string, url: string) => {
  if (typeof window !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title,
        text,
        url
      });
    } catch (err) {
      console.error('Error sharing:', err);
      // Fallback to copy URL to clipboard
      copyToClipboard(url);
    }
  } else {
    // Fallback for browsers that don't support Web Share API
    copyToClipboard(url);
  }
};