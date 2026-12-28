import React, { useEffect, useState } from 'react';
import { X, Calendar, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const SESSION_KEY = 'inua_retreat_popup_seen';

const RetreatPopup: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [hasBeenSeen, setHasBeenSeen] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (hasBeenSeen) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [hasBeenSeen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    setHasBeenSeen(true);
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors in private browsing modes
    }
  };

  const handleDismissToGuidance = () => {
    handleClose();
    navigate('/servicos#orientacao');
  };

  const handleOpenReminder = () => {
    setIsOpen(true);
  };

  const retreatFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSe_zkfVzllB7TULsCkltoQ1vsFA2qsjlu2pPpwzcqkVi5vAYQ/viewform';

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpenReminder}
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-deep-violet/95 text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-lg shadow-deep-violet/25 border border-gold/40 hover:bg-deep-violet hover:scale-105 transition-all duration-300 backdrop-blur-md"
        >
          <Sparkles size={15} className="text-gold shrink-0" />
          <span>{t.retreatPopup.reminderLabel}</span>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="retreat-popup-title"
        >
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-sm transition-opacity"
            onClick={handleClose}
          />

          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-purple-100 overflow-hidden animate-fadeIn">
            <div className="relative bg-gradient-to-br from-deep-violet via-purple-900 to-deep-violet px-6 pt-7 pb-6 text-white">
              <button
                type="button"
                onClick={handleClose}
                aria-label={t.retreatPopup.closeAriaLabel}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-gold/40 px-3 py-1 text-xs font-semibold tracking-wide text-gold uppercase mb-3">
                <Sparkles size={13} />
                <span>{t.retreatPopup.badge}</span>
              </div>

              <h2
                id="retreat-popup-title"
                className="text-2xl sm:text-3xl font-serif font-bold leading-tight text-white pr-8"
              >
                {t.retreatPopup.title}
              </h2>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-purple-900/80 text-sm sm:text-base leading-relaxed">
                {t.retreatPopup.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-2xl bg-purple-50/70 border border-purple-100 px-4 py-3">
                  <Calendar size={18} className="text-gold shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-purple-500 font-semibold">
                      {t.retreatPopup.dateLabel}
                    </p>
                    <p className="text-sm font-medium text-deep-violet">
                      {t.retreatPopup.dateValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-purple-50/70 border border-purple-100 px-4 py-3">
                  <MapPin size={18} className="text-gold shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-purple-500 font-semibold">
                      {t.retreatPopup.locationLabel}
                    </p>
                    <p className="text-sm font-medium text-deep-violet">
                      {t.retreatPopup.locationValue}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={retreatFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-deep-violet to-purple-800 hover:from-purple-900 hover:to-deep-violet text-white font-semibold px-6 py-3.5 text-sm shadow-lg shadow-purple-900/20 transition-all duration-300"
                >
                  <span>{t.retreatPopup.cta}</span>
                  <ArrowRight size={16} />
                </a>

                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center rounded-full border border-purple-200 text-purple-700 hover:bg-purple-50 font-medium px-5 py-3.5 text-sm transition-colors"
                >
                  {t.retreatPopup.dismiss}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RetreatPopup;