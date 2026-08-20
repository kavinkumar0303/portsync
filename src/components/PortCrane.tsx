import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PortCraneProps {
  position: [number, number, number];
  rangeZ?: [number, number]; // bounds to animate movement
}

export const PortCrane: React.FC<PortCraneProps> = ({ position, rangeZ = [-20, 20] }) => {
  const craneRef = useRef<THREE.Group>(null);
  const trolleyRef = useRef<THREE.Mesh>(null);

  // Slowly move the crane trolley back and forth to make the scene feel alive!
  useFrame(({ clock }) => {
    if (trolleyRef.current) {
      const time = clock.getElapsedTime();
      trolleyRef.current.position.x = Math.sin(time * 0.5) * 4;
    }
  });

  return (
    <group ref={craneRef} position={position}>
      {/* Crane Tracks on Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <planeGeometry args={[12, 0.1]} />
        <meshStandardMaterial color="#3B4B6F" />
      </mesh>

      {/* Main Structural Legs */}
      {/* Left leg */}
      <mesh position={[-4, 4, -2]}>
        <boxGeometry args={[0.4, 8, 0.4]} />
        <meshStandardMaterial color="#3D72C1" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[-4, 4, 2]}>
        <boxGeometry args={[0.4, 8, 0.4]} />
        <meshStandardMaterial color="#3D72C1" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Right leg */}
      <mesh position={[4, 4, -2]}>
        <boxGeometry args={[0.4, 8, 0.4]} />
        <meshStandardMaterial color="#3D72C1" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[4, 4, 2]}>
        <boxGeometry args={[0.4, 8, 0.4]} />
        <meshStandardMaterial color="#3D72C1" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Top Cross Booms (Bracing structure) */}
      <mesh position={[0, 8, -2]}>
        <boxGeometry args={[8.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#1D49B4" />
      </mesh>
      <mesh position={[0, 8, 2]}>
        <boxGeometry args={[8.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#1D49B4" />
      </mesh>

      {/* Overhead Trolley Runway / Girders */}
      <mesh position={[0, 8.4, 0]}>
        <boxGeometry args={[14, 0.4, 4.4]} />
        <meshStandardMaterial color="#3B4B6F" />
      </mesh>

      {/* Gantry Boom extending over water (visual look) */}
      <mesh position={[-7, 8.4, 0]}>
        <boxGeometry args={[6, 0.2, 3.8]} />
        <meshStandardMaterial color="#3D72C1" />
      </mesh>

      {/* Moving Trolley mesh */}
      <mesh ref={trolleyRef} position={[0, 7.8, 0]}>
        <boxGeometry args={[1.5, 0.8, 1.5]} />
        <meshStandardMaterial color="#C2CAD9" roughness={0.5} />
        
        {/* Cabins details */}
        <mesh position={[0, -0.6, 0.4]}>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.8} />
        </mesh>
        
        {/* Cables */}
        <mesh position={[0, -1.8, 0]}>
          <boxGeometry args={[0.04, 3.2, 0.04]} />
          <meshStandardMaterial color="#000000" />
        </mesh>

        {/* Spreader (Container clamp) */}
        <mesh position={[0, -3.4, 0]}>
          <boxGeometry args={[2.2, 0.2, 0.8]} />
          <meshStandardMaterial color="#1D49B4" />
        </mesh>
      </mesh>
    </group>
  );
};
export default PortCrane;
