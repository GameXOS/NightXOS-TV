import { useEffect, useState } from 'react';

interface BootSplashProps {
  onComplete?: () => void;
}

export function BootSplash({ onComplete }: BootSplashProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 1500);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2050);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`boot-splash${phase === 'fading' ? ' is-fading' : ''}`}
      role="status"
      aria-label="Starting TheOneOS TV Hub"
      onClick={() => {
        setPhase('done');
        onComplete?.();
      }}
    >
      <div className="boot-splash-inner">
        <img
          src="/assets/theoneos-logo.svg"
          alt="TheOneOS logo"
          className="boot-splash-logo"
        />
        <div className="boot-splash-bar" aria-hidden="true">
          <span />
        </div>
        <p className="boot-splash-label">TheOneOS Live TV Hub</p>
      </div>
    </div>
  );
}
