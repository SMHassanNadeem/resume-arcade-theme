import { useGLTF, useScroll } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useEffect, useRef } from "react"
import * as THREE from "three"
export default function ArcadeContainer() {
    let model = useGLTF('./cute_arcade_machine.glb')
    let meshes = {}
    model.scene.traverse((e) => {
        meshes[e.name] = e;
    })

    const groupRef = useRef()

    let scrollData = useScroll()
    useFrame((state, delta) => {
        const offset = scrollData.offset
        const rotationY = THREE.MathUtils.lerp(0, Math.PI / 3, offset) // rotate slowly
        const y = THREE.MathUtils.lerp(-50, -40, offset)
        if (groupRef.current) {
            groupRef.current.rotation.y = rotationY
            groupRef.current.position.set(17.5, y, 0)
        } 
    })

    useEffect(() => {
        model.scene.traverse((child) => {
            if (child.isMesh && child.name.includes("Box001_02")) {
                console.log(`Mesh: ${child.name} | Material: ${child.material?.name}`)
                if (child.name) {
                    if (child.material && child.material.color) {
                        child.material.color.set("pink")
                    }
                }
            }
        })
    }, [model])
    return (
        <group ref={groupRef} position={[17.5, -50, 0]}>
            <primitive object={model.scene} />
        </group>
    )
}