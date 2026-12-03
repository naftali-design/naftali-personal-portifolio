"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, OrbitControls, Stars } from "@react-three/drei"
import { useRef } from "react"
import { Mesh } from "three"

function GlobeSphere() {
  const mesh = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.16
      mesh.current.rotation.x += delta * 0.03
    }
  })

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1.45, 64, 64]} />
      <meshStandardMaterial
        color="#38bdf8"
        roughness={0.22}
        metalness={0.7}
        emissive="#0f172a"
        emissiveIntensity={0.36}
        transparent
        opacity={0.94}
      />
    </mesh>
  )
}

function TechPulse() {
  return (
    <group>
      {[...Array(8)].map((_, index) => {
        const angle = (index / 8) * Math.PI * 2
        return (
          <Float
            key={index}
            speed={1.2}
            rotationIntensity={0.35}
            floatIntensity={1.1}
          >
            <mesh
              position={[Math.cos(angle) * 2.4, Math.sin(angle) * 0.8, Math.sin(angle * 1.35) * 1.2]}
            >
              <icosahedronGeometry args={[0.13, 0]} />
              <meshStandardMaterial color="#a5b4fc" emissive="#38bdf8" emissiveIntensity={0.4} />
            </mesh>
          </Float>
        )
      })}
    </group>
  )
}

export default function HeroGlobe() {
  return (
    <div className="relative h-[520px] w-full rounded-[2rem] border border-white/10 bg-slate-950/60 shadow-2xl shadow-slate-950/30 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 6], fov: 36 }}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#60a5fa" />
        <pointLight position={[-4, 2, 6]} intensity={0.8} color="#06b6d4" />
        <Stars radius={120} depth={40} count={220} factor={5} saturation={0.8} fade speed={0.3} />
        <Float speed={1} rotationIntensity={0.35} floatIntensity={1.2}>
          <GlobeSphere />
        </Float>
        <TechPulse />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.14} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.18),transparent_22%)]" />
    </div>
  )
}
