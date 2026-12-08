import { useState } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import ClockWidget from './ClockWidget';
import ThemeToggle from './ThemeToggle';

function PlannerHeader() {
  const [showClock, setShowClock] = useState(true);
  const isOnline = useOnlineStatus();

  return (
    <>
      {!isOnline && (
        <div className="offline-banner" role="alert">
          You are offline
        </div>
      )}
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-title">Study Planner</span>
            <span className="brand-sub">Lab 13 — Hooks &amp; Context</span>
          </div>
          <div className="header-actions">
            <label className="clock-toggle">
              <input
                type="checkbox"
                checked={showClock}
                onChange={(e) => setShowClock(e.target.checked)}
              />
              Show clock
            </label>
            {showClock && <ClockWidget />}
            <ThemeToggle />
          </div>
        </div>
      </header>
    </>
  );
}

export default PlannerHeader;
