import { ReactNode, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface MotionCard3DProps {
  children: ReactNode;
  className?: string;
}

export function MotionCard3D({ children, className = '' }: MotionCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [state, setState] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    hovered: false,
  });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    const rotateY = (xPct - 0.5) * 9;
    const rotateX = -(yPct - 0.5) * 9;
    setState({
      rotateX,
      rotateY,
      glareX: xPct * 100,
      glareY: yPct * 100,
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setState({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      hovered: false,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: state.hovered
          ? `perspective(1000px) rotateX(${state.rotateX.toFixed(2)}deg) rotateY(${state.rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: state.hovered
          ? 'transform 90ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`relative rounded-xl ${
        state.hovered ? 'shadow-[0_20px_40px_-16px_rgba(22,34,53,0.18)]' : ''
      } ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200"
        style={{
          opacity: state.hovered ? 1 : 0,
          background: `radial-gradient(circle 280px at ${state.glareX}% ${state.glareY}%, rgba(255, 255, 255, 0.24), rgba(54, 94, 132, 0.05) 45%, transparent 72%)`,
        }}
      />
    </div>
  );
}
