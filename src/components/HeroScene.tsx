import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import { useRef, ReactNode } from 'react'
import { MathUtils, type Group, type OrthographicCamera } from 'three'
import { useReducedMotion, type MotionValue } from 'framer-motion'
import { parts } from '../data/servicesData'

type V3 = [number, number, number]
const BLUE = '#2563EB'

function Box({
  p,
  s,
  c,
  lit,
  glow,
}: {
  p: V3
  s: V3
  c: string
  lit: boolean
  glow?: boolean
}) {
  return (
    <mesh position={p}>
      <boxGeometry args={s} />
      <meshStandardMaterial
        color={c}
        roughness={0.45}
        metalness={0.25}
        emissive={BLUE}
        emissiveIntensity={lit ? 0.55 : glow ? 0.35 : 0}
      />
    </mesh>
  )
}

function Fan({
  p,
  r = 0.4,
  rot = [0, 0, 0],
  lit,
}: {
  p: V3
  r?: number
  rot?: V3
  lit: boolean
}) {
  const blades = useRef<Group>(null)
  const reducedMotion = useReducedMotion()
  useFrame((_, dt) => {
    if (blades.current && !reducedMotion) blades.current.rotation.z += dt * 6
  })
  return (
    <group position={p} rotation={rot}>
      <mesh>
        <torusGeometry args={[r, 0.04, 10, 40]} />
        <meshStandardMaterial
          color={BLUE}
          emissive={BLUE}
          emissiveIntensity={lit ? 0.8 : 0.3}
        />
      </mesh>
      <group ref={blades}>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh
            key={i}
            rotation={[0, 0, (i * Math.PI * 2) / 7]}
            position={[0, 0, 0]}
          >
            <boxGeometry args={[r * 0.9, r * 0.22, 0.02]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        ))}
      </group>
      <mesh>
        <cylinderGeometry args={[r * 0.18, r * 0.18, 0.06, 16]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
    </group>
  )
}

// Cada peça se afasta do suporte antes de se abrir lateralmente.
const defs: Record<
  string,
  { spread: V3; lift: number; label: V3; node: (l: boolean) => ReactNode }
> = {
  mobo: {
    spread: [-3.45, 0.35, 0.8],
    lift: 0.25,
    label: [-0.3, 2, 0.16],
    node: l => (
      <>
        <Box p={[-0.3, 0.2, 0.05]} s={[2.4, 3.2, 0.08]} c="#0b1220" lit={l} />
        <Box
          p={[0.45, -0.1, 0.12]}
          s={[0.35, 0.35, 0.08]}
          c="#94a3b8"
          lit={l}
        />
      </>
    ),
  },
  cpu: {
    spread: [-2.65, 1.95, 1.45],
    lift: 0.55,
    label: [-0.3, 1.28, 0.2],
    node: l => (
      <Box p={[-0.3, 0.9, 0.13]} s={[0.5, 0.5, 0.06]} c="#15803d" lit={l} />
    ),
  },
  cooler: {
    spread: [0.15, 2.83, 2.0],
    lift: 1.0,
    label: [-0.3, 1.62, 0.58],
    node: l => (
      <>
        <Box p={[-0.3, 0.9, 0.38]} s={[1.1, 1.1, 0.35]} c="#e2e8f0" lit={l} />
        <Fan p={[-0.3, 0.9, 0.58]} r={0.38} lit={l} />
      </>
    ),
  },
  ram: {
    spread: [2.85, 1.15, 1.45],
    lift: 0.65,
    label: [0.65, 1.84, 0.34],
    node: l => (
      <>
        <Box p={[0.55, 1.0, 0.2]} s={[0.1, 1.3, 0.3]} c={BLUE} lit={l} glow />
        <Box p={[0.75, 1.0, 0.2]} s={[0.1, 1.3, 0.3]} c={BLUE} lit={l} glow />
      </>
    ),
  },
  m2: {
    spread: [3.7, 0.05, 0.9],
    lift: 0.5,
    label: [0.65, 0.52, 0.22],
    node: l => (
      <>
        <Box p={[0.65, 0.2, 0.16]} s={[0.9, 0.22, 0.06]} c="#111827" lit={l} />
        {[0.4, 0.65, 0.9].map(x => (
          <Box
            key={x}
            p={[x, 0.2, 0.2]}
            s={[0.15, 0.1, 0.04]}
            c={BLUE}
            lit={l}
            glow
          />
        ))}
      </>
    ),
  },
  gpu: {
    spread: [0.85, -2.82, 2.3],
    lift: 1.15,
    label: [-0.1, -0.14, 1.1],
    node: l => (
      <>
        <Box p={[-0.1, -0.6, 0.6]} s={[2.3, 0.45, 0.95]} c="#f1f5f9" lit={l} />
        <Box
          p={[-0.1, -0.36, 0.6]}
          s={[2.3, 0.04, 0.95]}
          c={BLUE}
          lit={l}
          glow
        />
        <Fan p={[-0.6, -0.6, 1.1]} r={0.2} lit={l} />
        <Fan p={[0.4, -0.6, 1.1]} r={0.2} lit={l} />
      </>
    ),
  },
  psu: {
    spread: [-1.95, -1.4, 1.75],
    lift: 0.65,
    label: [-1.1, -1.18, 1.12],
    node: l => (
      <>
        <Box p={[-1.1, -1.75, 0.55]} s={[1.5, 0.8, 1.1]} c="#0b1220" lit={l} />
        <Fan p={[-1.1, -1.75, 1.12]} r={0.3} lit={l} />
      </>
    ),
  },
  hdd: {
    spread: [2.35, -0.45, 1.38],
    lift: 0.6,
    label: [1.55, -1.02, 0.74],
    node: l => (
      <>
        <Box p={[1.55, -1.45, 0.6]} s={[0.85, 0.6, 0.2]} c="#64748b" lit={l} />
        <Box
          p={[1.55, -1.45, 0.72]}
          s={[0.45, 0.28, 0.03]}
          c={BLUE}
          lit={l}
          glow
        />
      </>
    ),
  },
  case: {
    spread: [0, 0, -0.6],
    lift: 0,
    label: [2.05, 1.65, 0.7],
    node: l => (
      <>
        <Box p={[0, -2.2, 0.55]} s={[4.2, 0.1, 2]} c="#e2e8f0" lit={l} />
        <Box p={[0, 0.3, -0.12]} s={[4.2, 4.6, 0.06]} c="#cbd5e1" lit={l} />
        {[-2.05, 2.05].map(x =>
          [-0.1, 1.55].map(z => (
            <Box
              key={`${x}${z}`}
              p={[x, 0.05, z]}
              s={[0.07, 4.5, 0.07]}
              c="#e2e8f0"
              lit={l}
            />
          )),
        )}
        <Box p={[0, 2.35, 0.7]} s={[4.2, 0.08, 1.7]} c="#e2e8f0" lit={l} />
        <Fan p={[-1.6, 1.7, 0.1]} r={0.4} lit={l} />
        <Fan p={[2.05, 1.1, 0.7]} r={0.4} rot={[0, Math.PI / 2, 0]} lit={l} />
        <Fan p={[2.05, 0.0, 0.7]} r={0.4} rot={[0, Math.PI / 2, 0]} lit={l} />
      </>
    ),
  },
}

function Piece({
  id,
  name,
  progress,
  active,
  onHover,
  onPick,
}: {
  id: string
  name: string
  progress: MotionValue<number>
  active: boolean
  onHover: (i: string | null) => void
  onPick: (i: string) => void
}) {
  const g = useRef<Group>(null)
  const d = defs[id]
  useFrame(() => {
    if (!g.current) return
    const amount = progress.get()
    const lift = MathUtils.smoothstep(amount, 0, 0.37)
    const spread = MathUtils.smoothstep(amount, 0.22, 1)
    const [x, y, z] = d.spread
    g.current.position.set(
      x * spread,
      y * spread,
      d.lift * lift + (z - d.lift) * spread,
    )
  })
  return (
    <group
      ref={g}
      onPointerOver={e => {
        e.stopPropagation()
        onHover(id)
      }}
      onPointerOut={() => onHover(null)}
      onClick={e => {
        e.stopPropagation()
        onPick(id)
      }}
    >
      {d.node(active)}
      {active && (
        <Html position={d.label} center style={{ pointerEvents: 'none' }}>
          <span
            aria-hidden
            className="hidden whitespace-nowrap rounded-full bg-graphite px-3 py-1 text-xs font-bold text-white sm:inline-block"
          >
            {name}
          </span>
        </Html>
      )}
    </group>
  )
}

function SceneFraming({ progress }: { progress: MotionValue<number> }) {
  useFrame(({ camera, size }) => {
    const lens = camera as OrthographicCamera
    const amount = MathUtils.clamp(progress.get(), 0, 1)
    // Keep room for the spread and the labels, even in the narrow mobile canvas.
    const width = MathUtils.lerp(5.65, 11.15, amount)
    const height = MathUtils.lerp(5.8, 9.3, amount)
    const zoom = Math.min(size.width / width, size.height / height)
    if (lens.zoom !== zoom) {
      lens.zoom = zoom
      lens.updateProjectionMatrix()
    }
  })
  return null
}


export default function HeroScene({
  progress,
  shown,
  onHover,
  onPick,
}: {
  progress: MotionValue<number>
  shown: string
  onHover: (id: string | null) => void
  onPick: (id: string) => void
}) {
  const reducedMotion = useReducedMotion()
  return (
    <Canvas orthographic camera={{ position: [2.25, 1.35, 15] }} dpr={[1, 1.75]}>
      <SceneFraming progress={progress} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 6, 6]} intensity={1.3} />
      <directionalLight position={[-5, 2, -4]} intensity={0.4} />
      <group position={[0, -0.2, 0]}>
        {parts.map(p => (
          <Piece
            key={p.id}
            id={p.id}
            name={p.name}
            progress={progress}
            active={shown === p.id}
            onHover={onHover}
            onPick={onPick}
          />
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.8, 0.5]}>
        <circleGeometry args={[2.6, 40]} />
        <meshBasicMaterial color="#000" transparent opacity={0.12} />
      </mesh>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!reducedMotion}
        minAzimuthAngle={-0.18}
        maxAzimuthAngle={0.3}
        minPolarAngle={1.4}
        maxPolarAngle={1.64}
      />
    </Canvas>
  )
}
