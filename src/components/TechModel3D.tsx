'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function RotatingWireframe() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.LineSegments>(null);

  const icosaLines = useMemo(() => {
    const geo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.9, 1));
    const mat = new THREE.LineBasicMaterial({ color: '#888', transparent: true, opacity: 0.4 });
    return new THREE.LineSegments(geo, mat);
  }, []);
  const torusLines = useMemo(() => {
    const geo = new THREE.WireframeGeometry(new THREE.TorusKnotGeometry(0.5, 0.18, 32, 8));
    const mat = new THREE.LineBasicMaterial({
      color: 'rgba(255,255,255,0.6)',
      transparent: true,
      opacity: 0.5,
    });
    return new THREE.LineSegments(geo, mat);
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x += delta * 0.03;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.25;
      innerRef.current.rotation.z += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      <primitive ref={innerRef} object={icosaLines} />
      <primitive object={torusLines} />
    </group>
  );
}

export default function TechModel3D() {
  return (
    <div
      style={{
        width: '100%',
        height: 280,
        marginTop: 'clamp(24px, 4vw, 48px)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        style={{ background: 'transparent', width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={0.6} />
        <pointLight position={[-3, -2, 2]} intensity={0.3} color="#444" />
        <RotatingWireframe />
      </Canvas>
    </div>
  );
}
