"use client";

import { useState, useEffect } from 'react';
import styles from './CookieBanner.module.css';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'true');
    setShowBanner(false);
  };

  const declineCookies = () => {
    localStorage.setItem('cookie_consent', 'false');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className={styles.bannerContainer}>
      <div className={styles.bannerContent}>
        <div className={styles.textSection}>
          <h3 className={styles.title}>Vi bruger cookies 🍪</h3>
          <p className={styles.text}>
            Vi og vores partnere bruger cookies for at forbedre din oplevelse på vores hjemmeside, 
            tilpasse indhold og analysere vores trafik (GDPR). Du kan til enhver tid ændre dit samtykke.
          </p>
        </div>
        <div className={styles.buttonSection}>
          <button onClick={declineCookies} className={styles.declineButton}>
            Afvis
          </button>
          <button onClick={acceptCookies} className={styles.acceptButton}>
            Accepter alle
          </button>
        </div>
      </div>
    </div>
  );
}
