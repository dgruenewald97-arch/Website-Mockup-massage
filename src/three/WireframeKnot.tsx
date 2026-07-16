import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCssVariable } from "../lib/useCssVariable";

type WireframeKnotProps = {
  accentVar: string;
  position?: [number, number, number];
};

/**
 * Prozeduraler, verspannter Wireframe-Knoten – steht sinnbildlich für
 * Muskel-/Körperspannung. Läuft als idle-Rotation und folgt zusätzlich dem
 * Cursor (max. 15° Tilt), gedämpft per Lerp statt hartem Snap.
 */
export function WireframeKnot({ accentVar, position = [0, 0, 0] }: WireframeKnotProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = useCssVariable(accentVar);

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.6, 3);
    const posAttr = geo.attributes.position;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < posAttr.count; i++) {
      vertex.fromBufferAttribute(posAttr, i);
      const displacement =
        Math.sin(vertex.x * 2.2) * Math.cos(vertex.y * 2.6) * 0.18 +
        Math.sin(vertex.z * 3.1 + vertex.x) * 0.12;
      vertex.addScaledVector(vertex.clone().normalize(), displacement);
      posAttr.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const maxTilt = THREE.MathUtils.degToRad(15);
    const idle = state.clock.getElapsedTime() * 0.06;
    const targetX = idle * 0.5 + state.pointer.y * maxTilt;
    const targetY = idle + state.pointer.x * maxTilt;

    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetX, 0.04);
    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetY, 0.04);
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={position}>
      <meshBasicMaterial color={color || undefined} wireframe />
    </mesh>
  );
}
