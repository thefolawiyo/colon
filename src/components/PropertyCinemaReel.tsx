import React, { useState, useEffect } from 'react';
import { PropertyAngle } from '../data/siteData';

interface PropertyCinemaReelProps {
  angles: PropertyAngle[];
  alt: string;
  activeAngle?: number;
  autoPlay?: boolean;
  intervalMs?: number;
  isVisible?: boolean;
  className?: string;
}

const DRIFT_CLASSES = [
  'cinema-reel__img--drift-a',
  'cinema-reel__img--drift-b',
  'cinema-reel__img--drift-c',
] as const;

export const PropertyCinemaReel: React.FC<PropertyCinemaReelProps> = ({
  angles,
  alt,
  activeAngle,
  autoPlay = true,
  intervalMs = 3200,
  isVisible = true,
  className = '',
}) => {
  const [internalIdx, setInternalIdx] = useState(0);
  const isControlled = typeof activeAngle === 'number';
  const currentIdx = isControlled ? activeAngle! % angles.length : internalIdx % angles.length;

  useEffect(() => {
    if (isControlled || !autoPlay || !isVisible || angles.length <= 1) {
      if (!autoPlay) {
        setInternalIdx(0);
      }
      return;
    }
    const id = window.setInterval(() => {
      setInternalIdx((prev) => (prev + 1) % angles.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isControlled, autoPlay, isVisible, intervalMs, angles.length]);

  return (
    <div
      className={`cinema-reel ${isVisible ? 'cinema-reel--visible' : 'cinema-reel--hidden'} ${className}`}
    >
      {angles.map((angle, idx) => {
        const isActive = idx === currentIdx;
        const driftClass = DRIFT_CLASSES[idx % DRIFT_CLASSES.length];
        return (
          <img
            key={`${angle.src}-${idx}`}
            src={angle.src}
            alt={idx === 0 ? alt : `${alt} — ${angle.label}`}
            className={`cinema-reel__img ${driftClass} ${
              isActive && isVisible ? 'cinema-reel__img--active' : ''
            }`}
          />
        );
      })}
    </div>
  );
};
