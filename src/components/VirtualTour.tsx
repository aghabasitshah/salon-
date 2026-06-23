import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { motion, useInView } from 'motion/react';

function Panorama() {
  const texture = useTexture('https://images.unsplash.com/photo-1527736941177-223c530bd708?q=80&w=4000&auto=format&fit=crop');
  const sphereRef = useRef<THREE.Mesh>(null);

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;

  useFrame(() => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.0005; // Slow rotation
    }
  });

  return (
    <Sphere ref={sphereRef} args={[500, 60, 40]} scale={[-1, 1, 1]}>
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </Sphere>
  );
}

function Hotspot({ position, label }: { position: [number, number, number], label: string }) {
  return (
    <group position={position}>
      <Html center>
        <div className="relative group cursor-pointer">
          <div className="w-8 h-8 rounded-full border-2 border-white/50 bg-white/20 backdrop-blur-md flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-white/40">
            <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white]"></div>
          </div>
          <div className="absolute top-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-max bg-espresso/80 backdrop-blur-md text-white border border-white/20 px-4 py-2 text-xs uppercase tracking-widest rounded-sm">
            {label}
          </div>
        </div>
      </Html>
    </group>
  );
}

export function VirtualTour() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="uppercase tracking-[0.2em] text-terracotta text-sm">Interactive Experience</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-4 text-espresso">
            Virtual Salon Tour
          </h2>
          <p className="text-espresso/60 font-light max-w-lg mx-auto">
            Explore our state-of-the-art facilities before your arrival. Drag to look around.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
           transition={{ duration: 1, delay: 0.3 }}
           className="w-full h-[60vh] md:h-[70vh] rounded-sm overflow-hidden relative cursor-grab active:cursor-grabbing border-8 border-white shadow-2xl"
        >
          <div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.3)]"></div>
          
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center bg-espresso/5">
              <div className="w-12 h-12 border-t-2 border-r-2 border-terracotta rounded-full animate-spin"></div>
            </div>
          }>
            <Canvas camera={{ position: [0, 0, 0.1], fov: 70 }}>
              <OrbitControls 
                enableZoom={false} 
                enablePan={false}
                rotateSpeed={-0.5} // Reverse for natural drag feel inside sphere
                autoRotate={false}
              />
              <Panorama />
              <Hotspot position={[200, -20, 150]} label="Hair Studio" />
              <Hotspot position={[-150, 10, -200]} label="Beauty Lounge" />
              <Hotspot position={[0, -50, -250]} label="Relaxation Area" />
            </Canvas>
          </Suspense>
          
          {/* Overlay Hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none bg-espresso/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 text-white text-xs uppercase tracking-widest flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9l-3 3 3 3"/><path d="M19 15l3-3-3-3"/><path d="M12 4v16"/><path d="M22 12H2"/></svg>
            Drag to Explore
          </div>
        </motion.div>
      </div>
    </section>
  );
}
