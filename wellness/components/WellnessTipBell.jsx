import { useCallback, useEffect, useRef, useState } from 'react';
import { getTodayDateString } from '../../../core/utils/storage.js';
import { WELLNESS_TIPS, rotateWellnessTipIndex } from '../data/wellnessTips.js';

export default function WellnessTipBell({ forceClose = false, onOpen }) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [tipState, setTipState] = useState(() => rotateWellnessTipIndex(-1));

  const notifWrapperRef = useRef(null);
  const tipIndexRef = useRef(tipState.index);
  const tipDateRef = useRef(tipState.date);

  useEffect(() => {
    tipIndexRef.current = tipState.index;
    tipDateRef.current = tipState.date;
  }, [tipState]);

  useEffect(() => {
    if (forceClose) {
      setIsNotifOpen(false);
    }
  }, [forceClose]);

  const checkDateChange = useCallback(() => {
    const today = getTodayDateString();
    if (tipDateRef.current && today !== tipDateRef.current) {
      setTipState(rotateWellnessTipIndex(tipIndexRef.current));
    }
  }, []);

  // Midnight rotation timer & focus/visibility listeners (matching js/home.js)
  useEffect(() => {
    let timeoutId = null;

    function scheduleMidnightCheck() {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
      const msUntilMidnight = Math.max(1000, midnight.getTime() - now.getTime());
      timeoutId = setTimeout(() => {
        setTipState(rotateWellnessTipIndex(tipIndexRef.current));
        scheduleMidnightCheck();
      }, msUntilMidnight);
    }

    scheduleMidnightCheck();

    const handleFocus = () => checkDateChange();
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkDateChange();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [checkDateChange]);

  // Outside click closes Wellness dropdown
  useEffect(() => {
    function handleDocumentClick(event) {
      if (
        isNotifOpen &&
        notifWrapperRef.current &&
        !notifWrapperRef.current.contains(event.target)
      ) {
        setIsNotifOpen(false);
      }
    }

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [isNotifOpen]);

  function handleToggleNotif() {
    if (!isNotifOpen) {
      checkDateChange();
      if (typeof onOpen === 'function') {
        onOpen();
      }
    }
    setIsNotifOpen((prev) => !prev);
  }

  const currentTip = WELLNESS_TIPS[tipState.index] || WELLNESS_TIPS[0];

  return (
    <div className="notif-wrapper" style={{ position: 'relative' }} ref={notifWrapperRef}>
      <button
        id="notif-icon-btn"
        type="button"
        className="icon-button notif-btn"
        onClick={handleToggleNotif}
        title="Notifications"
        aria-label="Notifications"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#164E56"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <span className="notif-badge-dot" />
      </button>

      {/* Notification Dropdown */}
      <div
        id="notif-dropdown-menu"
        className="notif-dropdown"
        style={{ display: isNotifOpen ? 'block' : 'none' }}
      >
        <div className="notif-header">
          <span className="notif-title">Wellness Tip</span>
          <span className="notif-tag">Today</span>
        </div>
        <div className="notif-body">
          <p className="notif-text" id="wellness-tip-text">
            {currentTip.emoji} <strong>{currentTip.title}:</strong> {currentTip.text}
          </p>
        </div>
      </div>
    </div>
  );
}
