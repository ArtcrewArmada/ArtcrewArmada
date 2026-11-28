import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

export type ArtifactFinish = "bronze" | "gold" | "obsidian";

interface FinishConfig {
  primaryColor: string;
  secondaryColor: string;
  coreColor: string;
  metalness: number;
  roughness: number;
}

const FINISH_PRESETS: Record<ArtifactFinish, FinishConfig> = {
  bronze: {
    primaryColor: "#B08A3E",
    secondaryColor: "#7A5C24",
    coreColor: "#1D1B18",
    metalness: 0.88,
    roughness: 0.28,
  },
  gold: {
    primaryColor: "#D9B664",
    secondaryColor: "#A67C2E",
    coreColor: "#26211A",
    metalness: 0.95,
    roughness: 0.16,
  },
  obsidian: {
    primaryColor: "#3A3A40",
    secondaryColor: "#B08A3E",
    coreColor: "#111113",
    metalness: 0.92,
    roughness: 0.22,
  },
};

interface ArtifactSculptureProps {
  finish: ArtifactFinish;
  wireframe: boolean;
}

/**
 * Procedural luxury atelier sculpture inspired by horological gimbals
 * and upcycled maritime bronze relics.
 */
function ArtifactSculpture({ finish, wireframe }: ArtifactSculptureProps) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const middleRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const preset = FINISH_PRESETS[finish];

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.18;
      outerRingRef.current.rotation.y += delta * 0.12;
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.y -= delta * 0.26;
      middleRingRef.current.rotation.z += delta * 0.14;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x -= delta * 0.32;
      innerRingRef.current.rotation.z -= delta * 0.19;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      const targetScale = hovered ? 1.12 : 1 + Math.sin(t * 1.8) * 0.025;
      coreRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.08
      );
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
      <group
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "grab";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Outer Maritime Gimbal Ring */}
        <mesh ref={outerRingRef} castShadow receiveShadow>
          <torusGeometry args={[1.45, 0.055, 28, 96]} />
          <meshStandardMaterial
            color={preset.primaryColor}
            metalness={preset.metalness}
            roughness={preset.roughness}
            wireframe={wireframe}
          />
        </mesh>

        {/* Middle Horological Ring */}
        <mesh
          ref={middleRingRef}
          rotation={[Math.PI / 3, 0, 0]}
          castShadow
          receiveShadow
        >
          <torusGeometry args={[1.15, 0.042, 24, 80]} />
          <meshStandardMaterial
            color={preset.secondaryColor}
            metalness={preset.metalness}
            roughness={Math.min(1, preset.roughness + 0.08)}
            wireframe={wireframe}
          />
        </mesh>

        {/* Inner Precision Ring */}
        <mesh
          ref={innerRingRef}
          rotation={[0, Math.PI / 4, Math.PI / 6]}
          castShadow
          receiveShadow
        >
          <torusGeometry args={[0.85, 0.03, 20, 64]} />
          <meshStandardMaterial
            color={preset.primaryColor}
            metalness={preset.metalness}
            roughness={preset.roughness * 0.8}
            wireframe={wireframe}
          />
        </mesh>

        {/* Faceted Relic Core */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial
            color={preset.coreColor}
            metalness={0.85}
            roughness={0.2}
            emissive={preset.primaryColor}
            emissiveIntensity={hovered ? 0.35 : 0.12}
            wireframe={wireframe}
          />
        </mesh>

        {/* Subtle Equatorial Accent Pins */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 1.45, 0, Math.sin(angle) * 1.45]}
            castShadow
          >
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial
              color={preset.primaryColor}
              metalness={0.95}
              roughness={0.15}
              wireframe={wireframe}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export interface AtelierCanvasProps {
  finish: ArtifactFinish;
  autoRotate: boolean;
  wireframe: boolean;
}

export default function AtelierCanvas({
  finish,
  autoRotate,
  wireframe,
}: AtelierCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.8, 4.8], fov: 42 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      className="w-full h-full"
    >
      <color attach="background" args={["#111111"]} />
      <fog attach="fog" args={["#111111", 7, 15]} />

      {/* Studio Lighting */}
      <ambientLight intensity={0.35} />
      <spotLight
        position={[4, 6, 4]}
        angle={0.45}
        penumbra={0.8}
        intensity={2.4}
        color="#F5E6C8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-4, -2, -3]}
        intensity={0.9}
        color="#B08A3E"
      />
      <pointLight position={[0, 2.5, -3]} intensity={1.1} color="#F5F2EA" />

      {/* Procedural Studio HDRI Environment (no external network dependency) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#F5E6C8"
            position={[0, 5, -9]}
            scale={[10, 5, 1]}
          />
          <Lightformer
            form="circle"
            intensity={2}
            color="#B08A3E"
            position={[-5, 2, -1]}
            scale={3}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#F5F2EA"
            position={[6, 1, 2]}
            scale={[6, 2, 1]}
          />
        </group>
      </Environment>

      <ArtifactSculpture finish={finish} wireframe={wireframe} />

      {/* Subtle Gold Dust Motes */}
      <Sparkles
        count={36}
        scale={5.5}
        size={1.6}
        speed={0.25}
        opacity={0.45}
        color="#B08A3E"
      />

      <ContactShadows
        position={[0, -2.05, 0]}
        opacity={0.55}
        scale={8}
        blur={2.4}
        far={4}
        color="#000000"
      />

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        enablePan={false}
        minDistance={3.0}
        maxDistance={7.5}
        autoRotate={autoRotate}
        autoRotateSpeed={0.9}
      />
    </Canvas>
  );
}
