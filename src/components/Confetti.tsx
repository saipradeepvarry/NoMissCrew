import { useEffect, useState } from 'react';

type ConfettiProps = {
  active: boolean;
  onComplete?: () => void;
};

export default function Confetti({ active, onComplete }: ConfettiProps) {
  const [show, setShow] = useState(active);

  useEffect(() => {
    setShow(active);
    if (active) {
      const t = setTimeout(() => {
        setShow(false);
        onComplete && onComplete();
      }, 2600);
      return () => clearTimeout(t);
    }
  }, [active, onComplete]);

  if (!show) return null;

  const pieces = Array.from({ length: 28 });

  return (
    <div className="confetti-root pointer-events-none">
      {pieces.map((_, i) => {
        // randomize size, delay, rotation and horizontal drift
        const size = 8 + (i % 5);
        const delay = (i % 7) * 80; // stagger
        const drift = -40 + (i * 13) % 120; // end X offset for pile
        const duration = 1600 + (i % 6) * 120;
        const style: React.CSSProperties = {
          left: `${(i / pieces.length) * 100}%`,
          width: `${size}px`,
          height: `${size * 1.4}px`,
          animationDelay: `${delay}ms, ${delay}ms`,
          animationDuration: `${duration}ms, ${1200 + (i % 6) * 200}ms`,
          transform: `rotate(${(i % 4) * 45}deg)`,
          // pass CSS vars for end position
          // @ts-ignore - inline CSS variables
          ['--end-x' as any]: `${drift}px`,
        };

        return <div key={i} className={`confetti-piece confetti-${i % 6}`} style={style} />;
      })}
    </div>
  );
}
