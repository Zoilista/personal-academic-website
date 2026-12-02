
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMemo, useRef } from "react";

type MathAISceneProps = {
  className?: string;
};

const GRID = 9;
const HALF = 4;
const LAYER_SIZE = 27;
const CYCLE_DURATION = 18;

const vertexShader = `
  attribute vec3 aTarget;
  uniform float uMorph;

  void main() {
    vec3 transformed = mix(position, aTarget, uMorph);
    vec4 viewPosition = modelViewMatrix * vec4(transformed, 1.0);

    gl_Position = projectionMatrix * viewPosition;
  }
`;

const lineFragmentShader = `
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`;

function smoothStep(value: number) {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

function getMorphValue(time: number) {
  const phase = (time % CYCLE_DURATION) / CYCLE_DURATION;

  if (phase < 0.32) return 0;

  if (phase < 0.55) {
    return smoothStep((phase - 0.32) / 0.23);
  }

  if (phase < 0.76) return 1;

  if (phase < 0.99) {
    return 1 - smoothStep((phase - 0.76) / 0.23);
  }

  return 0;
}

function createSceneData() {
  const surface: THREE.Vector3[] = [];
  const network: THREE.Vector3[] = [];

  // Mathematical surface
  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) {
      const x = (col - HALF) * 0.36;
      const y = (row - HALF) * 0.36;

      const z =
        Math.sin(x * 1.2) * Math.cos(y * 1.2) * 0.58 +
        Math.sin(x * 0.65 + y * 0.8) * 0.18;

      surface.push(new THREE.Vector3(x, y, z));
    }
  }

  // Three neural network layers
  for (let layer = 0; layer < 3; layer++) {
    for (let depthRow = 0; depthRow < 3; depthRow++) {
      for (let neuron = 0; neuron < 9; neuron++) {
        const x = (layer - 1) * 1.65;
        const y = (4 - neuron) * 0.28;
        const z = (depthRow - 1) * 0.85;

        network.push(
          new THREE.Vector3(x, y, z)
        );
      }
    }
  }

  // Surface grid
  const surfaceEdges: [number, number][] = [];

  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) {
      const index = row * GRID + col;

      if (col < GRID - 1) {
        surfaceEdges.push([index, index + 1]);
      }

      if (row < GRID - 1) {
        surfaceEdges.push([index, index + GRID]);
      }
    }
  }

  // Neural connections
  const networkEdges: [number, number][] = [];

  for (let layer = 0; layer < 2; layer++) {
    for (let depthRow = 0; depthRow < 3; depthRow++) {
      for (let neuron = 0; neuron < 9; neuron++) {
        const source =
          layer * LAYER_SIZE +
          depthRow * 9 +
          neuron;

        // Connect each neuron to several neurons
        // in the next layer.
        for (let offset = -2; offset <= 2; offset++) {
          const targetNeuron = neuron + offset;

          if (targetNeuron < 0 || targetNeuron >= 9) {
            continue;
          }

          const targetDepth =
            (depthRow + Math.abs(offset)) % 3;

          const target =
            (layer + 1) * LAYER_SIZE +
            targetDepth * 9 +
            targetNeuron;

          networkEdges.push([source, target]);
        }
      }
    }
  }

  return {
    surface,
    network,
    surfaceEdges,
    networkEdges,
  };
}

function createEdgeGeometry(
  edges: [number, number][],
  surface: THREE.Vector3[],
  network: THREE.Vector3[]
) {
  const geometry = new THREE.BufferGeometry();

  const positions: number[] = [];
  const targets: number[] = [];

  for (const [start, end] of edges) {
    positions.push(...surface[start].toArray());
    positions.push(...surface[end].toArray());

    targets.push(...network[start].toArray());
    targets.push(...network[end].toArray());
  }

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "aTarget",
    new THREE.Float32BufferAttribute(targets, 3)
  );

  return geometry;
}

function MorphGeometry() {
  const nodeRef = useRef<THREE.InstancedMesh>(null);
  const surfaceMaterial = useRef<THREE.ShaderMaterial>(null);
  const networkMaterial = useRef<THREE.ShaderMaterial>(null);

  const data = useMemo(() => createSceneData(), []);

  const geometries = useMemo(
    () => ({
      surface: createEdgeGeometry(
        data.surfaceEdges,
        data.surface,
        data.network
      ),
      network: createEdgeGeometry(
        data.networkEdges,
        data.surface,
        data.network
      ),
    }),
    [data]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const morph = getMorphValue(state.clock.elapsedTime);

    if (surfaceMaterial.current) {
      surfaceMaterial.current.uniforms.uMorph.value = morph;
      surfaceMaterial.current.uniforms.uOpacity.value =
        0.38 * (1 - morph);
    }

    if (networkMaterial.current) {
      networkMaterial.current.uniforms.uMorph.value = morph;
      networkMaterial.current.uniforms.uOpacity.value =
        0.72 * morph;
    }

    if (nodeRef.current) {
      data.surface.forEach((point, index) => {
        dummy.position.lerpVectors(
          point,
          data.network[index],
          morph
        );

        const scale = THREE.MathUtils.lerp(
          0.55,
          1,
          morph
        );

        dummy.scale.setScalar(scale);
        dummy.updateMatrix();

        nodeRef.current!.setMatrixAt(index, dummy.matrix);
      });

      nodeRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Surface connections */}
      <lineSegments geometry={geometries.surface}>
        <shaderMaterial
          ref={surfaceMaterial}
          vertexShader={vertexShader}
          fragmentShader={lineFragmentShader}
          uniforms={{
            uMorph: { value: 0 },
            uOpacity: { value: 0.38 },
            uColor: { value: new THREE.Color("#A7E4C1") },
          }}
          transparent
          depthWrite={false}
        />
      </lineSegments>

      {/* Neural network connections */}
      <lineSegments geometry={geometries.network}>
        <shaderMaterial
          ref={networkMaterial}
          vertexShader={vertexShader}
          fragmentShader={lineFragmentShader}
          uniforms={{
            uMorph: { value: 0 },
            uOpacity: { value: 0 },
            uColor: { value: new THREE.Color("#91DDB4") },
          }}
          transparent
          depthWrite={false}
        />
      </lineSegments>

      {/* Actual 3D neurons */}
      <instancedMesh
        ref={nodeRef}
        args={[undefined, undefined, data.surface.length]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.047, 16, 16]} />

        <meshStandardMaterial
          color="#B8F0CE"
          emissive="#64B98A"
          emissiveIntensity={0.65}
          roughness={0.3}
          metalness={0.05}
        />
      </instancedMesh>
    </group>
  );
}

function CoordinateAxes() {
  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector3(-2.5, 0, 0),
      new THREE.Vector3(2.5, 0, 0),
      new THREE.Vector3(0, -2.5, 0),
      new THREE.Vector3(0, 2.5, 0),
      new THREE.Vector3(0, 0, -1.8),
      new THREE.Vector3(0, 0, 1.8),
    ];

    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color="#82948A"
        transparent
        opacity={0.18}
      />
    </lineSegments>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <pointLight
        position={[2, 3, 4]}
        intensity={1.2}
        color="#A7E4C1"
      />

      <CoordinateAxes />
      <MorphGeometry />
    </>
  );
}

export default function MathAIScene({
  className = "",
}: MathAISceneProps) {
  return (
    <div className={className}>
      <Canvas
        camera={{
          position: [5.2, 3.8, 7.5],
          fov: 36,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
