"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, PresentationControls, ContactShadows, useGLTF } from "@react-three/drei";

function CardModel(props: React.ComponentProps<"group">) {
     // loads /public/models/black-card.glb
     const { scene } = useGLTF("/models/black-card.glb");
     return <primitive object={scene} {...props} />;
}

// Preload model for snappy loads
useGLTF.preload("/models/black-card.glb");

export default function CardViewer() {
     return (
          <div className="w-full h-[440px] rounded-2xl bg-black/5">
               <Canvas camera={{ position: [0.3, 0.35, 1.2], fov: 35 }}>
                    <Suspense fallback={null}>
                         <Environment preset="city" />
                         <PresentationControls
                              global
                              polar={[-0.2, 0.4]}
                              azimuth={[-0.6, 0.6]}
                              snap
                         >
                              {/* scale/rotation are optional—tweak to taste */}
                              <group position={[0, 0, 0]} rotation={[Math.PI * 0.05, Math.PI * 0.15, 0]} scale={1}>
                                   <CardModel />
                              </group>
                         </PresentationControls>

                         {/* Soft ground shadow */}
                         <ContactShadows
                              position={[0, -0.02, 0]}
                              opacity={0.4}
                              scale={3}
                              blur={2.5}
                              far={2}
                         />
                         {/* Extra light (optional) */}
                         <directionalLight intensity={0.6} position={[2, 2, 1]} />
                         <ambientLight intensity={0.4} />
                    </Suspense>
               </Canvas>
          </div>
     );
}
