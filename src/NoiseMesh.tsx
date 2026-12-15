import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type NoiseMeshProps = { active: boolean };
const POINTS = 112;
const tones = ['#e7eae5', '#c4d2c8', '#9cafa9', '#778d89'];

function segments(points: THREE.Vector3[], dynamic = false) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array((points.length - 1) * 6);
  for (let i = 0; i < points.length - 1; i++) {
    points[i].toArray(positions, i * 6);
    points[i + 1].toArray(positions, i * 6 + 3);
  }
  const attribute = new THREE.BufferAttribute(positions, 3);
  if (dynamic) attribute.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', attribute);
  return geometry;
}

function ray(a: [number, number, number], b: [number, number, number]) {
  return segments([new THREE.Vector3(...a), new THREE.Vector3(...b)]);
}

function wavePoint(i: number, phase: number, index: number, strength: number) {
  const t = i / (POINTS - 1);
  const x = .68 + t * 3.98;
  const envelope = Math.sin(Math.PI * t) ** .8;
  const carrier = Math.sin(t * 48 - phase + index * .7) * .68
    + Math.sin(t * 89 - phase * 1.25 + index) * .32;
  return new THREE.Vector3(x, -.02 + (index - 1.5) * .12 * t + carrier * envelope * .45 * strength, (index - 1.5) * .10 * t);
}

export function NoiseMesh({ active }: NoiseMeshProps) {
  const group = useRef<THREE.Group>(null);
  const strength = useRef(active ? 1 : .16);
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.22, -.92);
    shape.lineTo(1.22, -.92);
    shape.lineTo(0, 1.23);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: .9, bevelEnabled: false });
    g.translate(0, 0, -.45);
    return g;
  }, []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);
  const incident = useMemo(() => ray([-4.65,.14,.08],[-.65,.14,.08]), []);
  const inside = useMemo(() => ray([-.65,.14,.08],[.68,-.02,.08]), []);
  const outputs = useMemo(() => tones.map((_, i) => ray([.68,-.02,.08],[4.66,(1.5-i)*.37,(i-1.5)*.12])), []);
  const waves = useMemo(() => tones.map((_, index) => {
    return segments(Array.from({length:POINTS}, (_, i) => wavePoint(i, 0, index, 1)), true);
  }), []);
  const contours = useMemo(() => [1.47, 1.72].map((radius) => segments(Array.from({length:97}, (_,i) => {
    const angle = i/96 * Math.PI*2;
    return new THREE.Vector3(Math.cos(angle)*radius,Math.sin(angle)*radius, -.55);
  }))), []);

  useFrame(({clock}, delta) => {
    strength.current = THREE.MathUtils.damp(strength.current, active ? 1 : .16, 3, delta);
    const time = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = -.24 + Math.sin(time*.4) * .10 * strength.current;
      group.current.rotation.x = .10 + Math.cos(time*.36) * .055 * strength.current;
      group.current.rotation.z = -.055;
    }
    waves.forEach((g, index) => {
      const attr = g.getAttribute('position');
      for (let i = 0; i < POINTS - 1; i++) {
        const a = wavePoint(i, time * 2.8 * (active ? 1 : .25), index, strength.current);
        const b = wavePoint(i+1, time * 2.8 * (active ? 1 : .25), index, strength.current);
        attr.setXYZ(i*2,a.x,a.y,a.z);
        attr.setXYZ(i*2+1,b.x,b.y,b.z);
      }
      attr.needsUpdate = true;
    });
  });
  return <>
    <ambientLight intensity={1.1}/>
    <pointLight position={[1,3,4]} intensity={15} color="#e5eee8"/>
    <group ref={group} scale={.85}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color="#cbd8d2" metalness={.15} roughness={.23} transparent opacity={.17} depthWrite={false} side={THREE.DoubleSide}/>
      </mesh>
      <lineSegments geometry={edges}><lineBasicMaterial color="#e5ebe6" transparent opacity={.88}/></lineSegments>
      {contours.map((g,i)=><lineSegments key={i} geometry={g}><lineBasicMaterial color="#81928b" transparent opacity={.12}/></lineSegments>)}
      <lineSegments geometry={incident}><lineBasicMaterial color="#eef0ec" transparent opacity={active ? .95 : .35}/></lineSegments>
      <lineSegments geometry={inside}><lineBasicMaterial color="#e1ebe4" transparent opacity={active ? .68 : .24}/></lineSegments>
      {outputs.map((g,i)=><lineSegments key={i} geometry={g}><lineBasicMaterial color={tones[i]} transparent opacity={active ? .44 : .15}/></lineSegments>)}
      {waves.map((g,i)=><lineSegments key={i} geometry={g} frustumCulled={false}><lineBasicMaterial color={tones[i]} transparent opacity={active ? .84 - i*.14 : .25}/></lineSegments>)}
    </group>
  </>;
}
