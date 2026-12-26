import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, Text } from "@react-three/drei";
import { EffectComposer, Noise, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { profile, projects } from "../data/profile";
import { enter, leave, pinned, pointer } from "../lib/scroll";
import { makeCardTexture } from "./cardTexture";
import { snapPosition } from "../lib/carousel";

const FONT = "/fonts/display-700.woff";
const smooth = (t: number) => t * t * (3 - 2 * t);
const damp = THREE.MathUtils.damp;

/**
 * Scroll "story" shared by every 3D object. The Director writes it once per
 * frame from DOM section positions; the rest of the scene only reads it.
 */
const story = { hero: 0, works: 0, carouselIn: 0, carouselOut: 0, carousel: 0, home: true };

function Director({ home }: { home: boolean }) {
  const { camera } = useThree();
  useFrame((_, dt) => {
    story.home = home;
    story.hero = smooth(leave("hero"));
    story.works = smooth(enter("works-intro"));
    story.carouselIn = smooth(enter("works"));
    story.carouselOut = smooth(leave("works"));
    // soft snap: mostly settle on a card, but keep a little live motion
    const raw = pinned("works") * (projects.length - 1);
    story.carousel = damp(story.carousel, snapPosition(raw), 5, dt);
    // gentle pointer parallax
    camera.position.x = damp(camera.position.x, pointer.x * 0.35, 3, dt);
    camera.position.y = damp(camera.position.y, pointer.y * 0.22, 3, dt);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ── Curved grid "room" that surrounds everything ─────────────────────────── */
const gridVert = /* glsl */ `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const gridFrag = /* glsl */ `
  varying vec2 vUv;
  uniform float uScroll;
  uniform float uOpacity;
  uniform vec2 uRepeat;
  void main(){
    vec2 g = vUv * uRepeat + vec2(0.0, uScroll);
    vec2 w = fwidth(g);
    vec2 l = abs(fract(g - 0.5) - 0.5) / w;
    float line = 1.0 - min(min(l.x, l.y), 1.0);
    vec2 c = abs(fract(g) - 0.5);
    float s = 0.07;
    float cross = (step(c.x, w.x * 0.9) * step(c.y, s)) + (step(c.y, w.y * 0.9) * step(c.x, s));
    float fade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
    float a = (line * 0.045 + min(cross, 1.0) * 0.2) * fade;
    gl_FragColor = vec4(vec3(1.0), a * uOpacity);
  }`;

function GridRoom() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uScroll: { value: 0 }, uOpacity: { value: 1 }, uRepeat: { value: new THREE.Vector2(64, 26) } }), []);
  useFrame((_, dt) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uScroll.value = (window.scrollY / window.innerHeight) * 0.6;
    // dim the room behind text-heavy content (after the carousel, and on inner pages)
    const target = story.home ? 1 - story.carouselOut * 0.65 : 0.4;
    u.uOpacity.value = damp(u.uOpacity.value, target, 4, dt);
  });
  return (
    <mesh position={[0, 0, -2]}>
      <cylinderGeometry args={[16, 16, 44, 96, 1, true]} />
      <shaderMaterial ref={mat} vertexShader={gridVert} fragmentShader={gridFrag} uniforms={uniforms} transparent depthWrite={false} side={THREE.BackSide} />
    </mesh>
  );
}

/* ── The glass "AI core": refracts whatever sits behind it ─────────────────── */
function GlassCore() {
  const ref = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const tmp = useMemo(() => ({ p: new THREE.Vector3(), q: new THREE.Vector3() }), []);

  useFrame((state, dt) => {
    const m = ref.current;
    if (!m) return;
    const wide = viewport.aspect > 1;
    const { hero, works, carouselIn, carouselOut, home } = story;
    // keyframes: [x, y, z, scale]
    const K = {
      hero: wide ? [0, 0, 1, 0.8] : [0, 0.1, 1, 0.48],
      statement: wide ? [2.3, -0.1, 0, 0.62] : [0, 1.5, -0.5, 0.55],
      works: [0, 0, 1.4, 1.1],
      carousel: [0, 2.3, -3.5, 0.42],
      gone: [0, 5, -5, 0.001],
    };
    const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
    let k = home ? K.hero : K.gone;
    if (home) {
      k = mix(k, K.statement, hero);
      k = mix(k, K.works, works);
      k = mix(k, K.carousel, carouselIn);
      k = mix(k, K.gone, carouselOut);
    }
    tmp.p.set(k[0], k[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.08, k[2]);
    m.position.lerp(tmp.p, 1 - Math.exp(-5 * dt));
    const s = damp(m.scale.x, k[3], 5, dt);
    m.scale.setScalar(s);
    m.visible = s > 0.01;
    const spin = 0.18 + works * (1 - carouselIn) * 0.9;
    m.rotation.y += dt * spin;
    m.rotation.x = damp(m.rotation.x, 0.35 + hero * 0.8 + works * 0.6, 3, dt);
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.3, 0]} />
      <MeshTransmissionMaterial
        backside
        backsideThickness={0.4}
        samples={6}
        resolution={512}
        thickness={1.1}
        roughness={0.06}
        ior={1.45}
        chromaticAberration={0.9}
        anisotropicBlur={0.25}
        distortion={0.4}
        distortionScale={0.4}
        temporalDistortion={0.12}
        iridescence={1}
        iridescenceIOR={1.3}
        iridescenceThicknessRange={[100, 900]}
        clearcoat={1}
        color="#ffffff"
      />
    </mesh>
  );
}

/* ── Giant display type (your name, then WORKS) ────────────────────────────── */
type TroikaText = THREE.Mesh & { fillOpacity: number };

function BigType({ text, z, opacity, scale = 0.92, color = "#ffffff" }: { text: string; z: number; opacity: () => number; scale?: number; color?: string }) {
  const ref = useRef<TroikaText>(null);
  const { viewport } = useThree();
  // on portrait screens, stack multi-word text so each line can be bigger
  const stacked = viewport.aspect < 1 && text.includes(" ");
  const lines = stacked ? text.split(" ") : [text];
  const longest = Math.max(...lines.map((l) => l.length));
  // fit the longest line to the viewport width (approx. 0.62em per glyph for this face)
  const size = Math.min((viewport.width * scale) / (longest * 0.62), 3.4);
  useFrame(() => {
    const t = ref.current;
    if (!t) return;
    const o = opacity();
    t.fillOpacity = o;
    t.visible = o > 0.005;
    t.position.y = (1 - o) * -0.4;
  });
  return (
    <Text ref={ref} font={FONT} fontSize={size} letterSpacing={-0.04} position={[0, 0, z]} anchorX="center" anchorY="middle" textAlign="center" lineHeight={0.92} color={color}>
      {lines.join("\n")}
    </Text>
  );
}

/* ── Curved 3D carousel of projects ────────────────────────────────────────── */
function Carousel() {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const R = 7.5;
  const step = 0.6;
  const textures = useMemo(() => projects.map((p, i) => makeCardTexture(p, i)), []);
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(4.4, 2.6, 48, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, -(pos.getX(i) ** 2) * 0.045); // gentle bend
    g.computeVertexNormals();
    return g;
  }, []);
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const vis = story.home ? story.carouselIn * (1 - story.carouselOut) : 0;
    g.visible = vis > 0.01;
    g.rotation.y = -story.carousel * step;
    const fit = Math.min(0.78, (viewport.width * 0.62) / 4.4);
    g.position.y = (viewport.aspect > 1 ? 0.5 : 0.9) - (1 - story.carouselIn) * 1.5;
    g.scale.setScalar(fit);
    g.position.z = -R * fit; // keep the front card on the z=0 plane
    mats.current.forEach((m, i) => {
      const d = Math.abs(i - story.carousel);
      m.opacity = vis * THREE.MathUtils.clamp(1 - d * 0.45, 0.12, 1);
    });
  });

  return (
    <group ref={group} position={[0, 0, -R]}>
      {projects.map((p, i) => (
        <mesh key={p.slug} geometry={geometry} position={[Math.sin(i * step) * R, 0, Math.cos(i * step) * R]} rotation={[0, i * step, 0]}>
          <meshBasicMaterial ref={(m) => { if (m) mats.current[i] = m; }} map={textures[i]} transparent toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene({ home }: { home: boolean }) {
  const name = profile.name.toUpperCase();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 8], fov: 35 }} gl={{ antialias: false, powerPreference: "high-performance" }}>
        <color attach="background" args={["#050507"]} />
        <Director home={home} />
        <GridRoom />
        <BigType text={name} z={-1.6} opacity={() => (story.home ? 1 - story.hero : 0)} />
        <BigType text="WORKS" z={-2.2} scale={1.05} color="#d4d4d8" opacity={() => (story.home ? story.works * (1 - story.carouselIn) * 0.9 : 0)} />
        <Carousel />
        <GlassCore />
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={4} position={[0, 5, -6]} scale={[12, 2, 1]} />
          <Lightformer intensity={2.5} rotation-y={Math.PI / 2} position={[-6, 1, -1]} scale={[20, 0.6, 1]} />
          <Lightformer intensity={2.5} rotation-y={-Math.PI / 2} position={[6, 1, -1]} scale={[20, 0.6, 1]} />
          <Lightformer form="ring" color="#a78bfa" intensity={3} position={[3, 2, 5]} scale={2} />
          <Lightformer form="ring" color="#22d3ee" intensity={3} position={[-3, -2, 5]} scale={2} />
        </Environment>
        <EffectComposer multisampling={0}>
          <ChromaticAberration offset={new THREE.Vector2(0.0005, 0.0005)} radialModulation={false} modulationOffset={0} />
          <Noise premultiply blendFunction={BlendFunction.ADD} opacity={0.5} />
          <Vignette eskil={false} offset={0.2} darkness={0.75} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
