import { useRef, useEffect, useState } from 'react';
import './Scene3D.css';

const Scene3D = ({ className = '' }) => {
  const containerRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = ((clientY / innerHeight) - 0.5) * 20;
      const y = ((clientX / innerWidth) - 0.5) * 20;
      
      setRotation({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className={`scene-3d ${className}`}>
      <div 
        className="scene-3d__container"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
        }}
      >
        <div className="shape-3d cube">
          <div className="cube__face cube__face--front" />
          <div className="cube__face cube__face--back" />
          <div className="cube__face cube__face--right" />
          <div className="cube__face cube__face--left" />
          <div className="cube__face cube__face--top" />
          <div className="cube__face cube__face--bottom" />
        </div>

        <div className="shape-3d pyramid">
          <div className="pyramid__face pyramid__face--front" />
          <div className="pyramid__face pyramid__face--right" />
          <div className="pyramid__face pyramid__face--back" />
          <div className="pyramid__face pyramid__face--left" />
          <div className="pyramid__face pyramid__face--bottom" />
        </div>

        <div className="shape-3d octahedron">
          <div className="octahedron__face octahedron__face--1" />
          <div className="octahedron__face octahedron__face--2" />
          <div className="octahedron__face octahedron__face--3" />
          <div className="octahedron__face octahedron__face--4" />
          <div className="octahedron__face octahedron__face--5" />
          <div className="octahedron__face octahedron__face--6" />
          <div className="octahedron__face octahedron__face--7" />
          <div className="octahedron__face octahedron__face--8" />
        </div>

        <div className="shape-3d ring">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="ring__segment"
              style={{ '--i': i }}
            />
          ))}
        </div>

        <div className="shape-3d sphere-wire">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="sphere-wire__ring"
              style={{ '--i': i }}
            />
          ))}
        </div>

        <div className="scene-3d__particles">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="particle"
              style={{
                '--delay': `${i * 0.5}s`,
                '--x': `${Math.random() * 100}%`,
                '--y': `${Math.random() * 100}%`,
                '--z': `${Math.random() * 200 - 100}px`,
                '--size': `${Math.random() * 4 + 2}px`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scene3D;
