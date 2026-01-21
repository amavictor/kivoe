import { useEffect, useState, useRef } from 'react';
import startupSound from '../../assets/audio/startup.mp3';
import { triggerMachineGunHaptic } from '../utils/native';

export const StartAnimation = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(startupSound);
    audioRef.current.play().catch(err => console.error('Error playing startup sound:', err));

    triggerMachineGunHaptic();

    const fadeOutTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 3500);

    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) {
        onComplete();
      }
    }, 4000);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(timer);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-9999 pointer-events-none"
      style={{
        padding: '4px',
        opacity: isFadingOut ? 0 : 1,
        transition: 'opacity 500ms ease-out',
      }}
    >
      <div className="w-full h-full border-glow-animation" />
    </div>
  );
};
