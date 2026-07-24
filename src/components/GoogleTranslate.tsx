"use client";
import { useEffect } from 'react';

export default function GoogleTranslate() {
  useEffect(() => {
    // Only add the script if it hasn't been added yet
    if (!document.querySelector('#google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);

      // Define the callback function globally
      (window as any).googleTranslateElementInit = () => {
        new (window as any).google.translate.TranslateElement(
          { pageLanguage: 'en', autoDisplay: false },
          'google_translate_element'
        );
      };
    }
  }, []);

  return (
    <>
      <div id="google_translate_element" style={{ display: 'none' }}></div>
      <style dangerouslySetInnerHTML={{
        __html: `
        /* Hide the annoying google translate top bar */
        .skiptranslate iframe {
          display: none !important;
        }
        body {
          top: 0px !important; 
        }
        /* Hide the original google translate element since we use a custom dropdown */
        .goog-te-gadget {
          display: none !important;
        }
      `}} />
    </>
  );
}
