import React, { useState, useEffect, useRef } from 'react';

interface InteractiveContainerProps {
  children: React.ReactNode;
}

const InteractiveContainer: React.FC<InteractiveContainerProps> = ({ children }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth - 0.5) * 2; // -1 to 1
      const y = (clientY / innerHeight - 0.5) * 2; // -1 to 1

      const tiltFactor = 6;
      setRotation({ x: y * -tiltFactor, y: x * tiltFactor });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full max-w-7xl max-h-[800px] transition-transform duration-200 ease-out [transform-style:preserve-3d]"
      style={{
        transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
      }}
    >
      {children}
    </div>
  );
};

export default InteractiveContainer;
