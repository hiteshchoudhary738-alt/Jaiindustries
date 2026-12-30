import React, { useState, useEffect } from 'react';

export const BRAND_NAME = 'JAI INDUSTRIES';
export const BRAND_NAME_HI = 'जय इंडस्ट्रीज';

const DEFAULT_TITLE_EN = 'JAI INDUSTRIES | Solar Installation Solutions & Rechargeable Torches';
const DEFAULT_TITLE_HI = 'जय इंडस्ट्रीज | सोलर इंस्टॉलेशन समाधान एवं रिचार्जेबल टॉर्च';

function isHindiDocument() {
  if (typeof document === 'undefined') return false;
  const lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  return lang === 'hi' || lang.startsWith('hi-');
}

/**
 * Renders the company brand name consistently across languages:
 * - English (default): JAI INDUSTRIES
 * - Hindi (<html lang="hi">): जय इंडस्ट्रीज
 *
 * Protected with translate="no" and class="notranslate" so browser/Google
 * Translate never overrides or misspells the Hindi brand name.
 */
export default function BrandName({ className = '', split = false, accentClass = 'text-[#0B4EA2]' }) {
  const [isHindi, setIsHindi] = useState(isHindiDocument);

  useEffect(() => {
    const syncLanguage = () => {
      const hindi = isHindiDocument();
      setIsHindi(hindi);

      if (hindi && document.title.includes('JAI INDUSTRIES')) {
        document.title = DEFAULT_TITLE_HI;
      } else if (!hindi && document.title === DEFAULT_TITLE_HI) {
        document.title = DEFAULT_TITLE_EN;
      }
    };

    syncLanguage();

    const observer = new MutationObserver(syncLanguage);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'class'],
    });

    return () => observer.disconnect();
  }, []);

  if (split) {
    return (
      <span translate="no" className={`notranslate ${className}`}>
        {isHindi ? 'जय' : 'JAI'}{' '}
        <span className={accentClass}>{isHindi ? 'इंडस्ट्रीज' : 'INDUSTRIES'}</span>
      </span>
    );
  }

  return (
    <span translate="no" className={`notranslate ${className}`}>
      {isHindi ? BRAND_NAME_HI : BRAND_NAME}
    </span>
  );
}
