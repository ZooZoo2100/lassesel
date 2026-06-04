"use client";

import { useState, useRef } from 'react';
import styles from './ContactSection.module.css';
import Button from './Button';

export default function ContactSection() {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Tak for din besked. Vi vender tilbage hurtigst muligt.');
  };

  const handleFiles = (incoming) => {
    const accepted = Array.from(incoming).filter(f =>
      f.type.startsWith('image/') || f.type === 'application/pdf'
    );
    // max 5 files, max 10 MB each
    const valid = accepted.filter(f => f.size <= 10 * 1024 * 1024).slice(0, 5 - files.length);
    if (valid.length < accepted.length) {
      alert('Filer over 10 MB er ikke tilladt.');
    }
    setFiles(prev => [...prev, ...valid].slice(0, 5));
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <section className="section">
      <div className={`container ${styles.grid}`}>

        {/* Contact Info */}
        <div className={styles.info}>
          <h2>Kontakt Lasses EL ApS</h2>
          <p className={styles.intro}>Ring eller skriv til os for en uforpligtende snak om din opgave.</p>

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <strong>Lasses EL ApS</strong><br />
              Aut. Elinstallatør ApS<br />
              Rytterhaven 4<br />
              5700 Svendborg
            </div>

            <div className={styles.detailItem}>
              <strong>Kontakt</strong><br />
              Tlf.: <a href="tel:62222422">62 22 24 22</a><br />
              Mobil: <a href="tel:40374048">40 37 40 48</a><br />
              E-mail: <a href="mailto:info@lasses-el.dk">info@lasses-el.dk</a>
            </div>

            <div className={styles.detailItem}>
              <strong>CVR</strong><br />
              30553128
            </div>
          </div>

          <div className={styles.facebookCard}>
            <a href="https://www.facebook.com/Elektrikersvendborg/" target="_blank" rel="noopener noreferrer">
              <img src="/images/facebook_cover.jpg" alt="Lasses EL ApS på Facebook" className={styles.facebookImage} />
              <div className={styles.facebookContent}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Følg os på Facebook for nyheder og opslag</span>
              </div>
            </a>
          </div>

          <div className={styles.mapContainer}>
            <iframe
              width="100%"
              height="280"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Rytterhaven%204,%205700%20Svendborg&t=&z=14&ie=UTF8&iwloc=&output=embed"
              title="Find os på kortet"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className={styles.formContainer}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Dit navn</label>
              <input 
                type="text" 
                id="name" 
                required 
                className={styles.input} 
                placeholder="Fx. Hans Jensen" 
                onInvalid={(e) => e.target.setCustomValidity('Udfyld venligst dit navn')}
                onInput={(e) => e.target.setCustomValidity('')}
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="phone">Telefonnummer</label>
                <input 
                  type="tel" 
                  id="phone" 
                  required 
                  className={styles.input} 
                  placeholder="Fx. 12 34 56 78" 
                  pattern="^[0-9\s\+]+$" 
                  onInvalid={(e) => {
                    if (e.target.validity.patternMismatch) {
                      e.target.setCustomValidity('Indtast venligst et gyldigt telefonnummer (kun tal, mellemrum eller +)');
                    } else if (e.target.validity.valueMissing) {
                      e.target.setCustomValidity('Udfyld venligst dit telefonnummer');
                    }
                  }}
                  onInput={(e) => e.target.setCustomValidity('')}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">E-mailadresse</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  className={styles.input} 
                  placeholder="Fx. navn@mail.dk" 
                  onInvalid={(e) => {
                    if (e.target.validity.typeMismatch) {
                      e.target.setCustomValidity('Indtast venligst en gyldig e-mailadresse med et @');
                    } else if (e.target.validity.valueMissing) {
                      e.target.setCustomValidity('Udfyld venligst din e-mailadresse');
                    }
                  }}
                  onInput={(e) => e.target.setCustomValidity('')}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="type">Type af opgave</label>
              <input 
                type="text" 
                id="type" 
                required 
                className={styles.input} 
                placeholder="Fx. ny belysning, fejl på installation..." 
                onInvalid={(e) => e.target.setCustomValidity('Angiv venligst hvilken type opgave det drejer sig om')}
                onInput={(e) => e.target.setCustomValidity('')}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Beskriv opgaven</label>
              <textarea 
                id="message" 
                rows="4" 
                required 
                className={styles.textarea} 
                placeholder="Fortæl os lidt mere om hvad du har brug for hjælp til..."
                onInvalid={(e) => e.target.setCustomValidity('Skriv venligst en kort beskrivelse af opgaven')}
                onInput={(e) => e.target.setCustomValidity('')}
              ></textarea>
            </div>

            {/* ── Photo upload ── */}
            <div className={styles.formGroup}>
              <label>
                Vedhæft billeder
                <span className={styles.labelHint}> (valgfrit · maks 5 billeder · 10 MB pr. fil)</span>
              </label>

              {/* Drop zone */}
              <div
                className={`${styles.dropZone} ${dragging ? styles.dragging : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                aria-label="Upload billeder"
                onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className={styles.fileInput}
                  onChange={(e) => handleFiles(e.target.files)}
                />
                <div className={styles.dropZoneIcon}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="32" height="32">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className={styles.dropZoneText}>
                  {dragging ? 'Slip billederne her' : 'Træk billeder hertil, eller klik for at vælge'}
                </p>
                <p className={styles.dropZoneHint}>PNG, JPG, HEIC op til 10 MB</p>
              </div>

              {/* Preview grid */}
              {files.length > 0 && (
                <div className={styles.previewGrid}>
                  {files.map((file, i) => (
                    <div key={i} className={styles.previewItem}>
                      <img
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className={styles.previewImg}
                      />
                      <div className={styles.previewOverlay}>
                        <span className={styles.previewName}>{file.name}</span>
                        <span className={styles.previewSize}>{formatSize(file.size)}</span>
                      </div>
                      <button
                        type="button"
                        className={styles.previewRemove}
                        onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                        aria-label={`Fjern ${file.name}`}
                      >
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="14" height="14">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                  {files.length < 5 && (
                    <button
                      type="button"
                      className={styles.previewAdd}
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Tilføj flere billeder"
                    >
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      <span>Tilføj</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <Button type="submit" variant="primary">
              Send forespørgsel
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="18" height="18">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
