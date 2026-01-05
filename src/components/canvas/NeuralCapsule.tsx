import React, { useRef, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, MeshDistortMaterial, MeshTransmissionMaterial, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';

const NeuralCore = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        }
    });

    return (
        <mesh ref={meshRef} scale={[1.2, 1.2, 1.2]}>
            <icosahedronGeometry args={[1, 4]} />
            <MeshDistortMaterial
                color="#6366f1"
                emissive="#a5b4fc"
                emissiveIntensity={4}
                roughness={0.2}
                metalness={1}
                distort={0.5}
                speed={3}
            />
        </mesh>
    );
};

const GlassCapsule = () => {
    return (
        <mesh>
            <capsuleGeometry args={[1.2, 2.5, 4, 16]} />
            <MeshTransmissionMaterial
                backside
                samples={8}
                thickness={2}
                chromaticAberration={0.2}
                anisotropy={0.3}
                distortion={0.5}
                distortionScale={0.5}
                temporalDistortion={0.1}
                iridescence={1}
                iridescenceIOR={1.2}
                iridescenceThicknessRange={[0, 1400]}
                roughness={0}
                metalness={0}
                clearcoat={1}
                attenuationDistance={0.5}
                attenuationColor="#ffffff"
                color="#c7d2fe"
                background={new THREE.Color('#050A14')}
            />
        </mesh>
    );
};

const NeuralCapsule = () => {
    return (
        <div className="w-full h-full min-h-[300px] relative">
            <ErrorBoundary fallback={null} onError={(e) => console.error("NeuralCapsule Error:", e)}>
                <Suspense fallback={null}>
                    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 7], fov: 45 }}>
                        {/* <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={45} /> Removed as camera prop is on Canvas */}
                        <ambientLight intensity={2} />
                        <pointLight position={[10, 10, 10]} intensity={3} color="#818cf8" />
                        <pointLight position={[-10, -10, -10]} intensity={2} color="#c084fc" />

                        <Float
                            speed={2}
                            rotationIntensity={0.5}
                            floatIntensity={0.5}
                            floatingRange={[-0.2, 0.2]}
                        >
                            <group>
                                <NeuralCore />
                                <GlassCapsule />
                                <Sparkles
                                    count={50}
                                    scale={4}
                                    size={4}
                                    speed={0.4}
                                    opacity={0.5}
                                    color="#a5b4fc"
                                />
                            </group>
                        </Float>
                        <Environment preset="city" />
                    </Canvas>
                </Suspense>
            </ErrorBoundary>
        </div>
    );
};

export default NeuralCapsule;
