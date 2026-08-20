import React, { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { useContainers } from "../context/ContainerContext";
import { Container } from "../types/container";
import { PortCrane } from "./PortCrane";

// Camera Controller inside Canvas to animate camera position and lookAt target smoothly
const CameraController: React.FC = () => {
  const { selectedContainer, simulationState, simulationProgress } = useContainers();
  const { camera } = useThree();

  // Reference vectors to interpolate
  const targetCamPos = useRef(new THREE.Vector3(15, 18, 25));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (selectedContainer) {
      // If container is simulating movement, track it dynamically!
      let focusX = selectedContainer.coordinates.x;
      let focusY = selectedContainer.coordinates.y;
      let focusZ = selectedContainer.coordinates.z;

      if (simulationState === "MOVING_TO_GATE") {
        // Gate target is at [0, 0, -35]
        focusX = THREE.MathUtils.lerp(selectedContainer.coordinates.x, 0, simulationProgress);
        focusY = THREE.MathUtils.lerp(selectedContainer.coordinates.y, 0, simulationProgress);
        focusZ = THREE.MathUtils.lerp(selectedContainer.coordinates.z, -35, simulationProgress);
      } else if (simulationState === "AT_GATE" || simulationState === "EXITED") {
        focusX = 0;
        focusY = 0;
        focusZ = -35;
      }

      // Position camera at an offset from container focus
      targetCamPos.current.set(focusX + 6, focusY + 6, focusZ + 8);
      targetLookAt.current.set(focusX, focusY, focusZ);
    } else {
      // Default overview camera coordinates
      targetCamPos.current.set(15, 18, 25);
      targetLookAt.current.set(0, 0, 0);
    }
  }, [selectedContainer, simulationState, simulationProgress]);

  useFrame((state) => {
    // Lerp camera position
    camera.position.lerp(targetCamPos.current, 0.05);

    // Lerp OrbitControls target if controls exist
    const controls = state.controls as any;
    if (controls) {
      controls.target.lerp(targetLookAt.current, 0.05);
      controls.update();
    }
  });

  return null;
};

// Selection Highlight Pin Component
interface SelectionPinProps {
  position: [number, number, number];
}

const SelectionPin: React.FC<SelectionPinProps> = ({ position }) => {
  const pinRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (pinRef.current) {
      // Floating pulse animation
      const elapsed = clock.getElapsedTime();
      pinRef.current.position.y = position[1] + 1.6 + Math.sin(elapsed * 4) * 0.15;
      // Rotation
      pinRef.current.rotation.y = elapsed * 2;
    }
  });

  return (
    <group ref={pinRef} position={[position[0], position[1] + 1.6, position[2]]}>
      {/* Downward cone pin */}
      <mesh rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.3, 0.7, 4]} />
        <meshStandardMaterial 
          color="#9EB4E4" 
          emissive="#1D49B4" 
          emissiveIntensity={1.2}
          roughness={0.2}
        />
      </mesh>
      
      {/* Halo pulse ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
        <torusGeometry args={[0.4, 0.05, 8, 24]} />
        <meshStandardMaterial 
          color="#9EB4E4" 
          emissive="#3D72C1" 
          emissiveIntensity={1.0}
        />
      </mesh>
    </group>
  );
};

// Main 3D Scene Wrapper
export const DigitalYard: React.FC = () => {
  const { 
    containers, 
    selectedContainer, 
    setSelectedContainer,
    simulationState,
    simulationProgress
  } = useContainers();

  const handleContainerClick = (e: any, container: Container) => {
    e.stopPropagation();
    setSelectedContainer(container);
  };

  // Determine container mesh color based on status/priority and selections
  const getContainerMaterialProps = (c: Container, isSelected: boolean) => {
    if (isSelected) {
      return {
        color: new THREE.Color("#1D49B4"),
        emissive: new THREE.Color("#9EB4E4"),
        emissiveIntensity: 0.8,
        roughness: 0.1,
        metalness: 0.5
      };
    }

    switch (c.status) {
      case "READY_TO_DEPART":
        return { color: new THREE.Color("#9EB4E4"), roughness: 0.4 }; // Accent Light
      case "DELAYED":
        return { color: new THREE.Color("#3B4B6F"), roughness: 0.6 }; // Shadow Navy
      case "INCOMING":
        return { color: new THREE.Color("#3D72C1"), roughness: 0.5 }; // Brand Secondary
      case "IN_YARD":
      default:
        // Steel blue for in yard
        return { color: new THREE.Color("#1D49B4"), roughness: 0.3 }; // Brand Primary
    }
  };

  return (
    <div className="w-full h-full min-h-[400px] bg-slate-900 rounded-xl relative overflow-hidden">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [15, 18, 25], fov: 45 }}
        shadows
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <pointLight position={[20, 30, 20]} intensity={0.8} castShadow />
        <directionalLight 
          position={[-20, 25, -20]} 
          intensity={0.6} 
          castShadow 
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <hemisphereLight groundColor={new THREE.Color("#1a1a24")} intensity={0.4} />

        {/* Camera and orbit controller */}
        <OrbitControls 
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2.1} // prevent going below ground
          minDistance={3}
          maxDistance={60}
        />
        <CameraController />

        {/* Ground Terminal concrete slab */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#2d3345" roughness={0.9} />
        </mesh>

        {/* Roads grid markers (Ambient Grey) */}
        {/* Horizontal Road */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -25]}>
          <planeGeometry args={[90, 8]} />
          <meshStandardMaterial color="#1a1e29" roughness={0.8} />
        </mesh>
        
        {/* Port Gate / Exit location visual */}
        <group position={[0, 0.05, -35]}>
          {/* Gate Plate */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[10, 6]} />
            <meshStandardMaterial color="#1D49B4" roughness={0.7} opacity={0.6} transparent />
          </mesh>
          {/* Pillars */}
          <mesh position={[-5, 2.5, 0]}>
            <boxGeometry args={[0.5, 5, 0.5]} />
            <meshStandardMaterial color="#3B4B6F" />
          </mesh>
          <mesh position={[5, 2.5, 0]}>
            <boxGeometry args={[0.5, 5, 0.5]} />
            <meshStandardMaterial color="#3B4B6F" />
          </mesh>
          {/* Gate beam */}
          <mesh position={[0, 5, 0]}>
            <boxGeometry args={[10.5, 0.5, 0.5]} />
            <meshStandardMaterial color="#3D72C1" />
          </mesh>
        </group>

        {/* Port Cranes on Terminal tracks */}
        <PortCrane position={[-22, 0, -5]} />
        <PortCrane position={[22, 0, 10]} />

        {/* Yard Label Signs on Ground */}
        {/* Yard A Label */}
        <Html position={[-12, 0.1, -21]} center transform distanceFactor={15}>
          <div className="px-2 py-0.5 bg-brand-primary text-white text-[8px] font-extrabold rounded select-none shadow">
            YARD A (LEFT)
          </div>
        </Html>
        {/* Yard B Label */}
        <Html position={[11, 0.1, -21]} center transform distanceFactor={15}>
          <div className="px-2 py-0.5 bg-brand-primary text-white text-[8px] font-extrabold rounded select-none shadow">
            YARD B (CENTER)
          </div>
        </Html>
        {/* Yard C Label */}
        <Html position={[0, 0.1, -21]} center transform distanceFactor={15}>
          <div className="px-2 py-0.5 bg-brand-primary text-white text-[8px] font-extrabold rounded select-none shadow">
            YARD C (RIGHT)
          </div>
        </Html>

        {/* Containers Stacks */}
        {containers
          .filter((c) => c.status !== "IN_TRANSIT" && c.status !== "DELIVERED")
          .map((c) => {
            const isSelected = selectedContainer?.tagNumber === c.tagNumber;
            const containerWidth = 1.0;
            const containerHeight = 1.2;
            const containerLength = c.containerType === "40 FT" ? 3.8 : 2.0;

            // Compute current coordinates. If simulating, interpolate to GATE [0, 0, -35]
            let x = c.coordinates.x;
            let y = c.coordinates.y;
            let z = c.coordinates.z;

            if (isSelected && simulationState === "MOVING_TO_GATE") {
              x = THREE.MathUtils.lerp(c.coordinates.x, 0, simulationProgress);
              // Drops to truck height (approx y: 0.4) on path
              y = THREE.MathUtils.lerp(c.coordinates.y, 0.2, simulationProgress);
              z = THREE.MathUtils.lerp(c.coordinates.z, -35, simulationProgress);
            } else if (isSelected && (simulationState === "AT_GATE" || simulationState === "EXITED")) {
              x = 0;
              y = 0.2;
              z = -35;
            }

            const materialProps = getContainerMaterialProps(c, isSelected);

            return (
              <group key={c.tagNumber}>
                <mesh
                  position={[x, y + containerHeight / 2, z]}
                  onClick={(e) => handleContainerClick(e, c)}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[containerWidth, containerHeight, containerLength]} />
                  <meshStandardMaterial {...materialProps} />
                  
                  {/* Container Ribbing / Grooves simulation (Wireframe double lines) */}
                  <lineSegments>
                    <edgesGeometry args={[new THREE.BoxGeometry(containerWidth, containerHeight, containerLength)]} />
                    <lineBasicMaterial color={isSelected ? "#FFFFFF" : "#C2CAD9"} opacity={0.2} transparent />
                  </lineSegments>

                  {/* Draw tag ID on container face when zoomed in */}
                  <Html
                    position={[0, containerHeight / 2 + 0.1, 0]}
                    center
                    distanceFactor={8}
                    className="pointer-events-none select-none"
                  >
                    <div className={`px-1 rounded text-[5px] font-extrabold uppercase whitespace-nowrap tracking-wide border ${
                      isSelected 
                        ? "bg-white text-brand-primary border-brand-primary" 
                        : "bg-slate-800/90 text-white border-slate-600"
                    }`}>
                      {c.containerNumber}
                    </div>
                  </Html>
                </mesh>

                {/* Selected Ring and Pin Highlight */}
                {isSelected && <SelectionPin position={[x, y + containerHeight, z]} />}
              </group>
            );
          })}
      </Canvas>

      {/* Touch Info overlay instructions */}
      <div className="absolute left-4 top-4 bg-slate-900/80 border border-slate-700 p-2.5 rounded-lg text-[10px] text-slate-300 pointer-events-none select-none space-y-0.5">
        <p className="font-bold text-white uppercase tracking-wider">3D Yard Controls</p>
        <p>• Left Click + Drag: Rotate View</p>
        <p>• Right Click + Drag: Pan Camera</p>
        <p>• Scroll / Pinch: Zoom In/Out</p>
        <p>• Click Container: Select & Inspect</p>
      </div>

      {/* Selected Container Live Simulation path overlay */}
      {selectedContainer && simulationState === "MOVING_TO_GATE" && (
        <div className="absolute right-4 top-4 bg-brand-primary text-white p-3 rounded-lg border border-brand-secondary text-xs font-semibold animate-pulse select-none">
          🚚 Dispatching container to gate... {Math.round(simulationProgress * 100)}%
        </div>
      )}
    </div>
  );
};
export default DigitalYard;
