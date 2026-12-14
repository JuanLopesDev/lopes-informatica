import { createContext, useContext, useRef } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { ContactShadows, Html, OrbitControls, RoundedBox } from '@react-three/drei'
import { MathUtils, type Group } from 'three'
import { componentes, type Componente, type Vec } from '../../data/componentes'

const AZUL = '#1f74ea'
const NAVY = '#1a2540'
const BRANCO = '#eef1f6'
const METAL = '#b9c2d0'

const Realce = createContext(false)
const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Bloco arredondado; acende em azul quando a peça está selecionada. */
function Bloco({ t, p = [0, 0, 0], cor, r = 0.03, metal = 0.25 }: { t: Vec; p?: Vec; cor: string; r?: number; metal?: number }) {
  const ativo = useContext(Realce)
  return (
    <RoundedBox args={t} position={p} radius={Math.min(r, Math.min(...t) / 2.1)} smoothness={3}>
      <meshStandardMaterial color={cor} metalness={metal} roughness={0.45} emissive={AZUL} emissiveIntensity={ativo ? 0.55 : 0} />
    </RoundedBox>
  )
}

function Ventoinha({ p = [0, 0, 0], raio, rot = [0, 0, 0] }: { p?: Vec; raio: number; rot?: Vec }) {
  const pas = useRef<Group>(null)
  const ativo = useContext(Realce)
  useFrame((_, dt) => {
    if (pas.current && !semMovimento()) pas.current.rotation.z -= dt * (ativo ? 9 : 2.5)
  })
  return (
    <group position={p} rotation={rot}>
      <mesh>
        <torusGeometry args={[raio, raio * 0.09, 12, 48]} />
        <meshStandardMaterial color={AZUL} emissive={AZUL} emissiveIntensity={ativo ? 1 : 0.35} />
      </mesh>
      <group ref={pas}>
        {Array.from({ length: 7 }, (_, i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 7]}>
            <mesh position={[raio * 0.5, 0, 0]} rotation={[0.5, 0, 0.35]}>
              <boxGeometry args={[raio * 0.7, raio * 0.3, 0.02]} />
              <meshStandardMaterial color={NAVY} roughness={0.5} />
            </mesh>
          </group>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[raio * 0.24, raio * 0.24, 0.1, 24]} />
          <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

function Modelo({ id }: { id: string }) {
  switch (id) {
    case 'placa':
      return <>
        <Bloco t={[2.7, 3, 0.08]} cor={NAVY} />
        <Bloco t={[0.55, 0.55, 0.14]} p={[0.55, -0.55, 0.09]} cor={METAL} metal={0.7} />
        <Bloco t={[0.22, 1.1, 0.24]} p={[-1.15, 0.75, 0.14]} cor={METAL} metal={0.7} />
        {[-0.95, -1.18, -1.38].map((y) => <Bloco key={y} t={[1.9, 0.07, 0.07]} p={[-0.25, y, 0.07]} cor="#0d1426" />)}
        {[[-0.9, -0.3], [-0.6, -0.3], [-0.3, -0.3], [1.05, 1.25], [1.05, 0.95]].map(([x, y]) => (
          <Bloco key={`${x}${y}`} t={[0.14, 0.14, 0.12]} p={[x, y, 0.09]} cor={METAL} metal={0.8} />
        ))}
      </>
    case 'cpu':
      return <>
        <Bloco t={[0.62, 0.62, 0.05]} cor="#2c7a5b" />
        <Bloco t={[0.46, 0.46, 0.07]} p={[0, 0, 0.04]} cor={METAL} metal={0.9} />
      </>
    case 'cooler':
      return <>
        {Array.from({ length: 9 }, (_, i) => <Bloco key={i} t={[0.82, 0.82, 0.025]} p={[0, 0, -0.26 + i * 0.058]} cor={METAL} metal={0.8} />)}
        <Bloco t={[0.95, 0.95, 0.08]} p={[0, 0, 0.27]} cor={BRANCO} />
        <Ventoinha p={[0, 0, 0.34]} raio={0.38} />
      </>
    case 'ram':
      return <>
        {[-0.14, 0.1].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <Bloco t={[0.08, 1.2, 0.34]} cor={BRANCO} />
            <Bloco t={[0.09, 1.2, 0.07]} p={[0, 0, 0.2]} cor={AZUL} />
          </group>
        ))}
      </>
    case 'm2':
      return <>
        <Bloco t={[1.05, 0.24, 0.05]} cor="#0d1426" />
        {[-0.3, 0.02, 0.32].map((x) => <Bloco key={x} t={[0.24, 0.16, 0.04]} p={[x, 0, 0.04]} cor={AZUL} />)}
      </>
    case 'gpu':
      return <>
        <Bloco t={[2.6, 0.52, 0.92]} cor={BRANCO} r={0.1} />
        <Bloco t={[2.62, 0.07, 0.94]} p={[0, 0.27, 0]} cor={NAVY} />
        <Ventoinha p={[-0.65, -0.01, 0.48]} raio={0.21} />
        <Ventoinha p={[0.55, -0.01, 0.48]} raio={0.21} />
      </>
    case 'fonte':
      return <>
        <Bloco t={[1.55, 0.86, 1.5]} cor={NAVY} r={0.08} />
        <Ventoinha p={[-0.25, 0, 0.77]} raio={0.31} />
        <Bloco t={[0.3, 0.5, 0.05]} p={[0.5, 0, 0.76]} cor={METAL} />
      </>
    case 'sata':
      return <>
        <Bloco t={[0.95, 0.72, 0.2]} cor={METAL} metal={0.75} r={0.06} />
        <Bloco t={[0.6, 0.34, 0.03]} p={[0, 0, 0.11]} cor={AZUL} />
      </>
    default:
      return <>
        {[0.6, -0.55].map((y) => <Ventoinha key={y} p={[0, y, 0]} raio={0.5} rot={[0, -Math.PI / 2, 0]} />)}
      </>
  }
}

interface PropsPeca { c: Componente; ativo: boolean; aberto: boolean; selecionar: (id: string | null) => void }

function Peca({ c, ativo, aberto, selecionar }: PropsPeca) {
  const grupo = useRef<Group>(null)
  const gl = useThree((s) => s.gl)
  useFrame((_, dt) => {
    const g = grupo.current
    if (!g) return
    const alvo = c.pos.map((v, i) => v + (aberto ? c.abre[i] : 0))
    if (ativo && !aberto && c.id !== 'placa') alvo[2] += 0.18
    g.position.set(
      MathUtils.damp(g.position.x, alvo[0], 6, dt),
      MathUtils.damp(g.position.y, alvo[1], 6, dt),
      MathUtils.damp(g.position.z, alvo[2], 6, dt),
    )
  })
  const entrar = (e: ThreeEvent<PointerEvent | MouseEvent>) => {
    e.stopPropagation()
    gl.domElement.style.cursor = 'pointer'
    selecionar(c.id)
  }
  return (
    <group ref={grupo} position={c.pos} onPointerOver={entrar} onClick={entrar} onPointerOut={() => (gl.domElement.style.cursor = 'grab')}>
      <Realce.Provider value={ativo}><Modelo id={c.id} /></Realce.Provider>
      {ativo && (
        <Html position={[0, c.topo, 0.3]} center zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <span className="rotulo3d">{c.nome}</span>
        </Html>
      )}
    </group>
  )
}

function Gabinete() {
  const chapa = (t: Vec, p: Vec, cor = BRANCO) => <Bloco t={t} p={p} cor={cor} r={0.05} />
  return (
    <group>
      {chapa([3.7, 4.7, 0.1], [0, 0, -1.02], '#d5dbe6')}
      {chapa([3.8, 0.14, 2.1], [0, 2.38, -0.02])}
      {chapa([3.8, 0.14, 2.1], [0, -2.38, -0.02])}
      {[-1.86, 1.86].flatMap((x) => [0.98, -1.02].map((z) => <Bloco key={`${x}${z}`} t={[0.1, 4.7, 0.1]} p={[x, 0, z]} cor={BRANCO} />))}
      {chapa([3.6, 0.06, 1.9], [0, -1.22, -0.07], '#d5dbe6')}
      {[-1.4, 1.4].map((x) => <Bloco key={x} t={[0.5, 0.16, 1.8]} p={[x, -2.52, 0]} cor={NAVY} />)}
      <Bloco t={[0.9, 0.035, 0.02]} p={[-1.2, 2.38, 1.04]} cor={AZUL} />
    </group>
  )
}

function Conjunto(props: { ativo: string | null; aberto: boolean; selecionar: (id: string | null) => void }) {
  const grupo = useRef<Group>(null)
  const { width, height } = useThree((s) => s.size)
  useFrame((_, dt) => {
    if (!grupo.current) return
    const alvo = Math.min(0.93, (width / height) * 0.95) * (props.aberto ? 0.78 : 1)
    grupo.current.scale.setScalar(MathUtils.damp(grupo.current.scale.x, alvo, 5, dt))
  })
  return (
    <group ref={grupo}>
      <Gabinete />
      {componentes.map((c) => <Peca key={c.id} c={c} ativo={props.ativo === c.id} aberto={props.aberto} selecionar={props.selecionar} />)}
    </group>
  )
}

export default function Cena(props: { ativo: string | null; aberto: boolean; selecionar: (id: string | null) => void }) {
  return (
    <Canvas
      camera={{ position: [-4.4, 2, 8.4], fov: 34 }}
      dpr={[1, 2]}
      onPointerMissed={() => props.selecionar(null)}
      // permite rolar a página com o dedo sobre o modelo
      onCreated={({ gl }) => setTimeout(() => { gl.domElement.style.touchAction = 'pan-y'; gl.domElement.style.cursor = 'grab' }, 0)}
      aria-label="Modelo 3D de um computador. Use a lista abaixo para selecionar os componentes."
      role="img"
    >
      <hemisphereLight args={['#ffffff', '#8d9bb5', 1.5]} />
      <directionalLight position={[-3, 5, 6]} intensity={1.6} />
      <directionalLight position={[5, 1, 2]} intensity={0.6} color="#bcd4ff" />
      <Conjunto {...props} />
      <ContactShadows position={[0, -2.75, 0]} opacity={0.28} scale={11} blur={2.6} far={4} />
      <OrbitControls enableZoom={false} enablePan={false} minAzimuthAngle={-1.1} maxAzimuthAngle={0.55} minPolarAngle={1} maxPolarAngle={1.75} />
    </Canvas>
  )
}
