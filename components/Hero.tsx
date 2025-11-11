'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Center } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { useRef, useMemo } from 'react';

// Create reusable heart shape
function createHeartShape() {
  const heartShape = new THREE.Shape();
  const x = 0, y = 0;
  heartShape.moveTo(x + 0.5, y - 1.9);
  heartShape.bezierCurveTo(x - 0.3, y - 1.54, x - 0.6, y - 1.1, x - 0.6, y - 0.7);
  heartShape.bezierCurveTo(x - 0.6, y - 0.7, x - 0.6, y, x, y);
  heartShape.bezierCurveTo(x + 0.4, y, x + 0.5, y - 0.5, x + 0.5, y - 0.5);
  heartShape.bezierCurveTo(x + 0.5, y - 0.5, x + 0.7, y, x + 1, y);
  heartShape.bezierCurveTo(x + 1.6, y, x + 1.6, y - 0.7, x + 1.6, y - 0.7);
  heartShape.bezierCurveTo(x + 1.6, y - 1.1, x + 1.2, y - 1.54, x + 0.5, y - 1.9);
  return heartShape;
}

// Create dollar sign shape - simple S with vertical line through it
function createDollarShape() {
  const dollarShape = new THREE.Shape();

  // Draw the S shape (outer curve)
  dollarShape.moveTo(0.7, 0.9);
  dollarShape.bezierCurveTo(0.5, 1.0, 0.2, 1.0, 0.1, 0.7);
  dollarShape.bezierCurveTo(0, 0.5, 0.1, 0.3, 0.3, 0.2);
  dollarShape.bezierCurveTo(0.45, 0.1, 0.55, 0.1, 0.65, 0);
  dollarShape.bezierCurveTo(0.8, -0.2, 0.8, -0.5, 0.65, -0.7);
  dollarShape.bezierCurveTo(0.5, -0.9, 0.2, -1.0, 0, -0.85);

  // Inner S (make it hollow)
  dollarShape.lineTo(0.15, -0.75);
  dollarShape.bezierCurveTo(0.3, -0.85, 0.5, -0.8, 0.6, -0.65);
  dollarShape.bezierCurveTo(0.7, -0.5, 0.7, -0.3, 0.6, -0.1);
  dollarShape.bezierCurveTo(0.5, 0.05, 0.4, 0.05, 0.35, 0.12);
  dollarShape.bezierCurveTo(0.2, 0.25, 0.15, 0.45, 0.25, 0.65);
  dollarShape.bezierCurveTo(0.35, 0.85, 0.55, 0.9, 0.7, 0.85);
  dollarShape.lineTo(0.7, 0.9);

  // Add vertical line through the middle
  dollarShape.moveTo(0.3, 1.1);
  dollarShape.lineTo(0.4, 1.1);
  dollarShape.lineTo(0.5, -1.1);
  dollarShape.lineTo(0.4, -1.1);
  dollarShape.lineTo(0.3, 1.1);

  return dollarShape;
}

// Create music note shape
function createMusicNoteShape() {
  const noteShape = new THREE.Shape();

  // Note head (circle)
  const headX = 0.3;
  const headY = -0.5;
  const headRadius = 0.3;

  // Draw circle for note head
  noteShape.moveTo(headX + headRadius, headY);
  noteShape.bezierCurveTo(
    headX + headRadius, headY + headRadius * 0.55,
    headX + headRadius * 0.55, headY + headRadius,
    headX, headY + headRadius
  );
  noteShape.bezierCurveTo(
    headX - headRadius * 0.55, headY + headRadius,
    headX - headRadius, headY + headRadius * 0.55,
    headX - headRadius, headY
  );
  noteShape.bezierCurveTo(
    headX - headRadius, headY - headRadius * 0.55,
    headX - headRadius * 0.55, headY - headRadius,
    headX, headY - headRadius
  );
  noteShape.bezierCurveTo(
    headX + headRadius * 0.55, headY - headRadius,
    headX + headRadius, headY - headRadius * 0.55,
    headX + headRadius, headY
  );

  // Hole in the middle (for the donut shape)
  const holeRadius = 0.12;
  const hole = new THREE.Path();
  hole.moveTo(headX + holeRadius, headY);
  hole.bezierCurveTo(
    headX + holeRadius, headY - holeRadius * 0.55,
    headX + holeRadius * 0.55, headY - holeRadius,
    headX, headY - holeRadius
  );
  hole.bezierCurveTo(
    headX - holeRadius * 0.55, headY - holeRadius,
    headX - holeRadius, headY - holeRadius * 0.55,
    headX - holeRadius, headY
  );
  hole.bezierCurveTo(
    headX - holeRadius, headY + holeRadius * 0.55,
    headX - holeRadius * 0.55, headY + holeRadius,
    headX, headY + holeRadius
  );
  hole.bezierCurveTo(
    headX + holeRadius * 0.55, headY + holeRadius,
    headX + holeRadius, headY + holeRadius * 0.55,
    headX + holeRadius, headY
  );
  noteShape.holes.push(hole);

  // Stem (vertical line) - create as a rectangle
  const stemWidth = 0.1;
  const stemX = headX + headRadius - 0.05;
  const stemY1 = headY - 0.1;
  const stemY2 = headY + 1.0;

  noteShape.moveTo(stemX, stemY1);
  noteShape.lineTo(stemX + stemWidth, stemY1);
  noteShape.lineTo(stemX + stemWidth, stemY2);
  noteShape.lineTo(stemX, stemY2);
  noteShape.lineTo(stemX, stemY1);

  return noteShape;
}

function AnimatedHeart() {
  const meshRef = useRef<THREE.Mesh>(null);
  const heartShape = useMemo(() => createHeartShape(), []);

  const extrudeSettings = {
    depth: 0.4,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 2,
    bevelSize: 0.1,
    bevelThickness: 0.1
  };

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    }
  });

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={3}>
      <mesh ref={meshRef} rotation={[0, 0, 0]} scale={0.8}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshStandardMaterial
          color="#ff69b4"
          metalness={0.3}
          roughness={0.2}
          emissive="#ff1493"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

// Small floating heart
function SmallHeart({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const heartShape = useMemo(() => createHeartShape(), []);

  const extrudeSettings = {
    depth: 0.1,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  };

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
      <mesh position={position} scale={0.15} rotation={[0, Math.random() * Math.PI, 0]}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshStandardMaterial
          color={color}
          metalness={0.4}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// Diamond shape using octahedron - looks like a gem
function SmallDiamond({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={3} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={0.3} rotation={[0, Math.random() * Math.PI, 0]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.1}
          emissive={color}
          emissiveIntensity={0.5}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
}

// Sparkle shape - 4-pointed star made from cones
function SmallSparkle({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.02;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
      <group ref={meshRef} position={position} scale={0.25}>
        {/* 4 points in a cross pattern */}
        <mesh rotation={[0, 0, 0]}>
          <coneGeometry args={[0.3, 1.5, 4]} />
          <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.6}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.3, 1.5, 4]} />
          <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.6}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.3, 1.5, 4]} />
          <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.6}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.3, 1.5, 4]} />
          <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Small floating dollar sign
function SmallDollar({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const dollarShape = useMemo(() => createDollarShape(), []);

  const extrudeSettings = {
    depth: 0.1,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  };

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
      <mesh position={position} scale={0.3} rotation={[0, Math.random() * Math.PI, 0]}>
        <extrudeGeometry args={[dollarShape, extrudeSettings]} />
        <meshStandardMaterial
          color={color}
          metalness={0.5}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// Small floating music note
function SmallMusicNote({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const noteShape = useMemo(() => createMusicNoteShape(), []);

  const extrudeSettings = {
    depth: 0.1,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  };

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
      <mesh position={position} scale={0.25} rotation={[0, Math.random() * Math.PI, 0]}>
        <extrudeGeometry args={[noteShape, extrudeSettings]} />
        <meshStandardMaterial
          color={color}
          metalness={0.4}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// Generate random floating elements
function FloatingElements() {
  const colors = ['#ff69b4', '#ff1493', '#ba55d3', '#9370db', '#87ceeb', '#00bfff', '#ffd700', '#ff6347'];

  const elements = useMemo(() => {
    const items = [];
    // Generate 30 random elements - just hearts
    for (let i = 0; i < 30; i++) {
      const position: [number, number, number] = [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6 - 2
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const speed = 1 + Math.random() * 2;

      items.push({
        type: 'heart',
        position,
        color,
        speed,
        key: i
      });
    }
    return items;
  }, []);

  return (
    <>
      {elements.map((element) => (
        <SmallHeart key={element.key} position={element.position} color={element.color} speed={element.speed} />
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff69b4" />
          <AnimatedHeart />
          <FloatingElements />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="mb-4 text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
            AF STACKS
          </h1>
          {/* <p className="text-2xl md:text-3xl font-light text-gray-700 mb-8">
            Hip Hop Artist • Producer • Songwriter
          </p> */}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
          >
            Listen Now
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-gray-600"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
