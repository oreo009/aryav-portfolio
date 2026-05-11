import { Canvas } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';

function FloatingNode({ position, scale, color }) {
  return (
    <Float rotationIntensity={0.8} floatIntensity={1.2} speed={1.2} floatingRange={[0.15, 0.35]}>
      <mesh position={position} scale={scale} castShadow>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.65} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
}

function HeroScene() {
  return (
    <div className="pointer-events-none relative h-[460px] overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/70 shadow-glow sm:h-[540px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,171,255,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(88,226,255,0.08),transparent_30%)]" />
      <Canvas camera={{ position: [0, 1.2, 5], fov: 35 }} className="relative h-full w-full">
        <ambientLight intensity={0.45} />
        <directionalLight position={[2, 4, 3]} intensity={1.3} />
        <directionalLight position={[-3, -1, -2]} intensity={0.65} />
        <FloatingNode position={[-1.4, 0.2, 0]} scale={0.9} color={'#68D6FF'} />
        <FloatingNode position={[1.5, -0.3, -0.5]} scale={0.7} color={'#5CA8FF'} />
        <Float rotationIntensity={0.35} floatIntensity={0.75} speed={0.8} floatingRange={[0.05, 0.12]}>
          <mesh position={[0.5, 0.4, 0.2]} rotation={[0.8, 0.6, 0.2]}>
            <torusKnotGeometry args={[0.55, 0.16, 120, 24]} />
            <meshStandardMaterial color="#1E3D60" roughness={0.18} metalness={0.8} emissive="#2E90FF" emissiveIntensity={0.1} />
          </mesh>
        </Float>
        <Html center>
          <div className="pointer-events-none absolute left-1/2 top-1/2 w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-slate-950/90 p-4 text-center shadow-soft backdrop-blur-2xl">
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-300/90">Control plane</p>
            <p className="mt-3 text-sm text-slate-200">Ambient cluster status | latency 18ms</p>
          </div>
        </Html>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} maxPolarAngle={Math.PI / 2.1} minPolarAngle={Math.PI / 3} />
      </Canvas>
    </div>
  );
}

export default HeroScene;
