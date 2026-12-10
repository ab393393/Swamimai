import React, { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Canvas } from "@react-three/fiber";
import { Color } from "three";
function Crystal() {
  const [angle, turn] = useState(0.4);
  const viewer = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => viewer.current?.focus({ preventScroll: true }), []);
  return (
    <div className="model-layout">
      <div
        ref={viewer}
        aria-describedby="model-status"
        role="group"
        aria-label="Interactive crystal study"
        tabIndex={0}
        style={{ height: "100%", touchAction: "pan-y" }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            turn((a) => a + (e.key === "ArrowRight" ? 0.18 : -0.18));
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.focus();
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) turn((a) => a + e.movementX * 0.012);
        }}
      >
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.6, 4.4], fov: 42 }}
          gl={{ alpha: true, antialias: true }}
          fallback={<p>See the crystal still life in the gallery.</p>}
        >
          <ambientLight intensity={1.4} />
          <directionalLight position={[3, 4, 3]} intensity={2.8} />
          <group rotation={[0.05, angle, -0.13]}>
            <mesh>
              <cylinderGeometry args={[0.65, 0.6, 1.5, 6]} />
              <meshStandardMaterial
                color={new Color("#8c738b")}
                roughness={0.29}
                metalness={0.15}
                flatShading
              />
            </mesh>
            <mesh position={[0, 1.13, 0]}>
              <coneGeometry args={[0.65, 0.76, 6]} />
              <meshStandardMaterial
                color="#b99faf"
                roughness={0.25}
                flatShading
              />
            </mesh>
          </group>
        </Canvas>
      </div>
      <div className="model-controls">
        <button
          className="outline"
          type="button"
          onClick={() => turn((a) => a - 0.18)}
        >
          Rotate left
        </button>
        <button
          className="outline"
          type="button"
          onClick={() => turn((a) => a + 0.18)}
        >
          Rotate right
        </button>
      </div>
    </div>
  );
}
export function mountModel(el: HTMLElement) {
  createRoot(el).render(<Crystal />);
}
