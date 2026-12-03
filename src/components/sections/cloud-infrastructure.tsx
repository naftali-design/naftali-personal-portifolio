"use client"

import { Canvas } from "@react-three/fiber"
import { Float, OrbitControls, Environment } from "@react-three/drei"
import { motion } from "framer-motion"
import Image from "next/image"

function InfrastructureScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 40 }} className="h-full w-full">
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 6]} intensity={1.2} color="#60a5fa" />
      <pointLight position={[-5, 2, 4]} intensity={0.5} color="#22d3ee" />
      <Environment preset="city" />

      <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.9}>
        <mesh position={[-1.8, 0.4, -0.2]}>
          <boxGeometry args={[1.2, 0.8, 1.2]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.65} roughness={0.18} />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={1.4}>
        <mesh position={[1.6, -0.2, 0.2]}> 
          <boxGeometry args={[1.05, 0.6, 1.05]} />
          <meshStandardMaterial color="#7c3aed" metalness={0.6} roughness={0.15} />
        </mesh>
      </Float>

      <Float speed={0.8} rotationIntensity={0.25} floatIntensity={1.3}>
        <mesh position={[0, 1.1, 0]}> 
          <sphereGeometry args={[0.7, 64, 64]} />
          <meshStandardMaterial color="#38bdf8" emissive="#22d3ee" emissiveIntensity={0.4} roughness={0.22} metalness={0.5} />
        </mesh>
      </Float>

      <mesh position={[0, -1.25, 0]}> 
        <circleGeometry args={[5.5, 80]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} />
      </mesh>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.08} />
    </Canvas>
  )
}

export default function CloudInfrastructure() {
  return (
    <section id="cloud-infrastructure" className="py-20 bg-slate-950 text-white overflow-hidden section-snap">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              3D Infrastructure Experience
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Cloud Infrastructure in Motion</h2>
            <p className="max-w-xl text-slate-300 leading-8">
              A premium interactive 3D scene showing floating servers, cloud nodes, secure shield layers, and network connections to mirror modern enterprise infrastructure.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300 mb-3">Secure Design</p>
                <p className="text-slate-100 leading-7">Dynamic infrastructure with encryption, shielded perimeter models, and resilient cloud services.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300 mb-3">Connected Services</p>
                <p className="text-slate-100 leading-7">Floating server instances, cloud icons and network flows powered by React Three Fiber.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative min-h-[480px] md:min-h-[640px] w-full rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 shadow-2xl shadow-slate-950/40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-slate-900/40 to-indigo-950/70" />
            <div className="absolute top-[-10%] left-[-10%] w-64 md:w-72 h-64 md:h-72 rounded-full bg-cyan-500/10 blur-[100px] md:blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-80 md:w-96 h-80 md:h-96 rounded-full bg-blue-500/10 blur-[120px] md:blur-[140px]" />
            <div className="relative h-[480px] md:h-[640px] w-full">
              <Image
                src="/cloud-infrastructure.png"
                alt="Cloud cybersecurity infrastructure architecture diagram"
                fill
                className="w-full h-full object-cover object-center block"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 35vw"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
