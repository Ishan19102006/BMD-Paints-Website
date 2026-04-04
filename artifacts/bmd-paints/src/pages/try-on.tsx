import { Component, Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Grid } from "@react-three/drei";
import * as THREE from "three";
import type { ReactNode } from "react";

import { RAL_COLORS, RALColor } from "@/lib/colors";
import { Check, RotateCcw, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  render() { return this.state.error ? this.props.fallback : this.props.children; }
}

type ObjectType = "beam" | "gate" | "rack";

function webGLSupported(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
  } catch {
    return false;
  }
}

const OBJECTS: { id: ObjectType; label: string }[] = [
  { id: "beam",  label: "I-Beam" },
  { id: "gate",  label: "Metal Gate" },
  { id: "rack",  label: "Industrial Rack" },
];

/* ── shared material ── */
function PaintMaterial({ color, roughness = 0.25, metalness = 0.8 }: { color: string; roughness?: number; metalness?: number }) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      envMapIntensity={1.2}
    />
  );
}

/* ── Alloy Wheel ── */
function WheelModel({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (group.current) group.current.rotation.y += d * 0.3; });

  const spokes = 6;
  return (
    <group ref={group} rotation={[Math.PI / 2, 0, 0]}>
      {/* Outer rim */}
      <mesh>
        <torusGeometry args={[1.2, 0.12, 32, 100]} />
        <PaintMaterial color={color} roughness={0.2} metalness={0.9} />
      </mesh>
      {/* Inner rim lip */}
      <mesh>
        <torusGeometry args={[1.08, 0.06, 16, 80]} />
        <meshStandardMaterial color="#111" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Spokes */}
      {Array.from({ length: spokes }).map((_, i) => {
        const angle = (i / spokes) * Math.PI * 2;
        const x = Math.cos(angle) * 0.62;
        const y = Math.sin(angle) * 0.62;
        return (
          <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle]}>
            <boxGeometry args={[0.13, 1.1, 0.07]} />
            <PaintMaterial color={color} roughness={0.25} metalness={0.85} />
          </mesh>
        );
      })}
      {/* Center hub */}
      <mesh>
        <cylinderGeometry args={[0.22, 0.22, 0.12, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.9} />
      </mesh>
      {/* Center cap */}
      <mesh>
        <cylinderGeometry args={[0.10, 0.10, 0.14, 32]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Lug nuts */}
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0.07]}>
            <cylinderGeometry args={[0.025, 0.025, 0.06, 6]} />
            <meshStandardMaterial color="#888" roughness={0.2} metalness={1} />
          </mesh>
        );
      })}
      {/* Tire */}
      <mesh>
        <torusGeometry args={[1.2, 0.34, 32, 100]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.0} />
      </mesh>
    </group>
  );
}

/* ── I-Beam ── */
function BeamModel({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (group.current) group.current.rotation.y += d * 0.2; });

  return (
    <group ref={group}>
      {/* Top flange */}
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[1.8, 0.18, 0.7]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Bottom flange */}
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[1.8, 0.18, 0.7]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Web */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.12, 2.02, 0.55]} />
        <PaintMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Stiffener plates */}
      {[-0.5, 0.5].map((x, i) => (
        <mesh key={i} position={[x, 0, 0]}>
          <boxGeometry args={[0.08, 2.0, 0.52]} />
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.7} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Metal Gate ── */
function GateModel({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (group.current) group.current.rotation.y += d * 0.18; });

  const verticals = 7;
  const width = 3.2;
  const height = 2.4;

  return (
    <group ref={group}>
      {/* Frame - top */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, 0.1, 0.1]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Frame - bottom */}
      <mesh position={[0, -height / 2, 0]}>
        <boxGeometry args={[width, 0.1, 0.1]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Frame - left post */}
      <mesh position={[-width / 2, 0, 0]}>
        <boxGeometry args={[0.12, height + 0.2, 0.12]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Frame - right post */}
      <mesh position={[width / 2, 0, 0]}>
        <boxGeometry args={[0.12, height + 0.2, 0.12]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Mid rail */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[width - 0.06, 0.08, 0.08]} />
        <PaintMaterial color={color} />
      </mesh>
      {/* Vertical bars */}
      {Array.from({ length: verticals }).map((_, i) => {
        const x = -width / 2 + 0.2 + (i * (width - 0.4)) / (verticals - 1);
        return (
          <group key={i}>
            <mesh position={[x, 0, 0]}>
              <boxGeometry args={[0.07, height - 0.15, 0.07]} />
              <PaintMaterial color={color} roughness={0.3} />
            </mesh>
            {/* Decorative top spear */}
            <mesh position={[x, height / 2 + 0.18, 0]}>
              <coneGeometry args={[0.055, 0.28, 4]} />
              <PaintMaterial color={color} roughness={0.2} metalness={0.9} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ── Industrial Rack ── */
function RackModel({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (group.current) group.current.rotation.y += d * 0.2; });

  const shelves = [1.2, 0.2, -0.8];
  return (
    <group ref={group}>
      {/* Uprights */}
      {[-1.1, 1.1].map((x, i) => (
        <mesh key={i} position={[x, 0, 0]}>
          <boxGeometry args={[0.09, 3.0, 0.09]} />
          <PaintMaterial color={color} />
        </mesh>
      ))}
      {/* Back uprights */}
      {[-1.1, 1.1].map((x, i) => (
        <mesh key={i} position={[x, 0, -0.6]}>
          <boxGeometry args={[0.09, 3.0, 0.09]} />
          <PaintMaterial color={color} />
        </mesh>
      ))}
      {/* Shelves */}
      {shelves.map((y, i) => (
        <group key={i}>
          {/* Shelf surface */}
          <mesh position={[0, y, -0.3]}>
            <boxGeometry args={[2.2, 0.06, 0.65]} />
            <meshStandardMaterial color="#e8e8e8" roughness={0.6} metalness={0.2} />
          </mesh>
          {/* Front beam */}
          <mesh position={[0, y - 0.08, 0]}>
            <boxGeometry args={[2.2, 0.08, 0.08]} />
            <PaintMaterial color={color} />
          </mesh>
          {/* Back beam */}
          <mesh position={[0, y - 0.08, -0.6]}>
            <boxGeometry args={[2.2, 0.08, 0.08]} />
            <PaintMaterial color={color} />
          </mesh>
        </group>
      ))}
      {/* Cross braces */}
      {[-1, 1].map((x, i) => (
        <mesh key={i} position={[x * 1.1, 0, -0.3]} rotation={[Math.PI / 4, 0, 0]}>
          <boxGeometry args={[0.05, 0.9, 0.05]} />
          <PaintMaterial color={color} roughness={0.4} />
        </mesh>
      ))}
      {/* Upright holes */}
      {[-1.1, 1.1].map((x, xi) =>
        Array.from({ length: 10 }).map((_, i) => (
          <mesh key={`${xi}-${i}`} position={[x, -1.2 + i * 0.28, 0.01]}>
            <boxGeometry args={[0.04, 0.05, 0.02]} />
            <meshStandardMaterial color="#000" />
          </mesh>
        ))
      )}
    </group>
  );
}

function SceneObject({ type, color }: { type: ObjectType; color: string }) {
  switch (type) {
    case "beam":  return <BeamModel  color={color} />;
    case "gate":  return <GateModel  color={color} />;
    case "rack":  return <RackModel  color={color} />;
  }
}

function Scene({ type, color }: { type: ObjectType; color: string }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
      <directionalLight position={[-5, 4, -5]} intensity={0.6} color="#c0d8ff" />
      <pointLight position={[0, 5, 0]} intensity={0.4} />

      <Suspense fallback={null}>
        <Environment preset="city" />
        <SceneObject type={type} color={color} />
        <ContactShadows
          position={[0, -1.65, 0]}
          opacity={0.45}
          scale={6}
          blur={2.5}
          far={3}
        />
        <Grid
          position={[0, -1.65, 0]}
          args={[10, 10]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#aaaaaa"
          sectionSize={2}
          sectionThickness={1}
          sectionColor="#888888"
          fadeDistance={10}
          fadeStrength={1}
          infiniteGrid
        />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={2}
        maxDistance={7}
        autoRotate={false}
        makeDefault
      />
    </>
  );
}

export function TryOnPage() {
  const searchParams = new URLSearchParams(window.location.search);
  const initialColorCode = searchParams.get("color");

  const [selectedColor, setSelectedColor] = useState<RALColor>(
    RAL_COLORS.find(c => c.ral === initialColorCode) || RAL_COLORS.find(c => c.ral === "RAL 3020")!
  );
  const [selectedObject, setSelectedObject] = useState<ObjectType>("beam");
  const [canvasKey, setCanvasKey] = useState(0);

  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem({
      id: `color-${selectedColor.ral}`,
      name: `${selectedColor.ral} – ${selectedColor.name} (1 kg)`,
      price: 450,
      type: "color",
      colorHex: selectedColor.hex,
      ral: selectedColor.ral,
    });
    toast({ title: "Added to Cart", description: `${selectedColor.ral} added to your cart.` });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-[#1a1a2e] overflow-hidden">

      {/* ── TOP: Object Selector ── */}
      <div className="flex items-center justify-center gap-2 px-4 py-3 bg-[#0f0f1a] border-b border-white/10 flex-shrink-0">
        {OBJECTS.map(obj => (
          <button
            key={obj.id}
            onClick={() => setSelectedObject(obj.id)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
              selectedObject === obj.id
                ? "bg-accent text-white shadow-lg shadow-accent/30"
                : "text-white/50 hover:text-white hover:bg-white/10"
            }`}
          >
            {obj.label}
          </button>
        ))}

        <button
          onClick={() => setCanvasKey(k => k + 1)}
          title="Reset camera"
          className="ml-4 p-2 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* ── MIDDLE: 3D Canvas + color info ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* 3D Canvas */}
        <div className="flex-1 relative">
          <WebGLErrorBoundary
            fallback={
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-white/50">
                <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center text-3xl">🎨</div>
                <p className="text-sm font-medium">3D preview requires a WebGL-capable browser.</p>
              </div>
            }
          >
          {!webGLSupported() ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-white/50">
              <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center text-3xl">🎨</div>
              <p className="text-sm font-medium">3D preview requires a WebGL-capable browser.</p>
            </div>
          ) : (
          <Canvas
            key={canvasKey}
            shadows
            camera={{ position: [3, 2, 4], fov: 40 }}
            gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
            className="w-full h-full"
          >
            <Scene type={selectedObject} color={selectedColor.hex} />
          </Canvas>
          )}
          </WebGLErrorBoundary>

          {/* Overlay hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/30 text-xs font-medium tracking-widest uppercase pointer-events-none">
            Drag to rotate · Scroll to zoom
          </div>

          {/* Color badge overlay */}
          <div className="absolute top-4 left-4 flex items-center gap-3 bg-black/40 backdrop-blur-md rounded-xl px-4 py-2.5 border border-white/10">
            <div className="w-8 h-8 rounded-md shadow-inner" style={{ backgroundColor: selectedColor.hex }} />
            <div>
              <div className="text-[10px] font-mono text-white/50 uppercase">{selectedColor.ral}</div>
              <div className="text-sm font-bold text-white leading-tight">{selectedColor.name}</div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Color picker ── */}
        <div className="w-64 bg-[#0f0f1a] border-l border-white/10 flex flex-col overflow-hidden flex-shrink-0">
          <div className="px-4 py-3 border-b border-white/10">
            <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">Select RAL Color</p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 grid grid-cols-4 gap-1.5" style={{ scrollbarWidth: "thin" }}>
            {RAL_COLORS.map(color => (
              <button
                key={color.ral}
                onClick={() => setSelectedColor(color)}
                title={`${color.ral} – ${color.name}`}
                className={`aspect-square rounded-md transition-all ${
                  selectedColor.ral === color.ral
                    ? "ring-2 ring-white scale-110 shadow-lg z-10 relative"
                    : "hover:scale-105 opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {selectedColor.ral === color.ral && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white drop-shadow" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM: Order bar ── */}
      <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#0f0f1a] border-t border-white/10 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl shadow-inner border border-white/10 flex-shrink-0"
            style={{ backgroundColor: selectedColor.hex }}
          />
          <div>
            <p className="text-[11px] font-mono text-white/40 uppercase tracking-widest">{selectedColor.ral}</p>
            <p className="text-lg font-display font-black text-white leading-tight">{selectedColor.name}</p>
            <p className="text-xs text-white/40">{selectedColor.hex.toUpperCase()} · ₹450/kg</p>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="flex items-center gap-2 px-8 py-3 bg-accent text-white font-bold rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-accent/20 text-sm"
        >
          <ShoppingCart className="w-4 h-4" />
          Order This Color
        </button>
      </div>
    </div>
  );
}
