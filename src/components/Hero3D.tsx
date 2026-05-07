import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars, TorusKnot } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

const SpinningKnot = () => {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.3;
      ref.current.rotation.y += delta * 0.4;
    }
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <TorusKnot ref={ref} args={[1, 0.35, 200, 32]} scale={1.1}>
        <MeshDistortMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.4}
          roughness={0.1}
          metalness={0.9}
          distort={0.35}
          speed={2}
        />
      </TorusKnot>
    </Float>
  );
};

const FloatingSpheres = () => {
  const positions: [number, number, number][] = [
    [-3, 1.5, -2],
    [3, -1.5, -1],
    [-2.5, -2, 1],
    [2.8, 2, 0],
  ];
  const colors = ["#22d3ee", "#ec4899", "#a855f7", "#22d3ee"];
  return (
    <>
      {positions.map((p, i) => (
        <Float key={i} speed={1 + i * 0.3} rotationIntensity={0.5} floatIntensity={2}>
          <Sphere args={[0.25, 32, 32]} position={p}>
            <meshStandardMaterial
              color={colors[i]}
              emissive={colors[i]}
              emissiveIntensity={0.6}
              roughness={0.2}
            />
          </Sphere>
        </Float>
      ))}
    </>
  );
};

export const Hero3D = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#a855f7" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#22d3ee" />
        <pointLight position={[0, 5, 0]} intensity={0.6} color="#ec4899" />
        <SpinningKnot />
        <FloatingSpheres />
        <Stars radius={50} depth={50} count={2000} factor={3} fade speed={1} />
      </Suspense>
    </Canvas>
  );
};
