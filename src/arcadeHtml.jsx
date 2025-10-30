import { useRef } from 'react';
import planet from './assets/planet.png'
import { motion, useTransform } from 'motion/react'
import { useFrame } from '@react-three/fiber';
import * as THREE from "three"
import { useScroll } from "@react-three/drei"
export default function ArcadeHtml() {
    // const { scrollYProgress } = useScroll()
    // const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.4])
    const name = 'I\'m S.M.HASSAN';
    const title = 'A WEBDEVELOPER'

    const boxRef = useRef()
    const scrollData = useScroll()
    useFrame(() => {
        const offset = scrollData.offset; // 0 → 1 based on scroll

        if (!boxRef.current) return;

        const scaleValue = THREE.MathUtils.lerp(1, 0.2, offset);
        const rotation = THREE.MathUtils.lerp(0, -29, offset);
        const fontSize = THREE.MathUtils.lerp(4, 0, offset);
        const opacity = THREE.MathUtils.lerp(0.9, 0, offset);
        const width = THREE.MathUtils.lerp(90, 5, offset);
        const height = THREE.MathUtils.lerp(100, 50, offset);
        const marginLeft = THREE.MathUtils.lerp(6, 0, offset);
        const marginTop = THREE.MathUtils.lerp(0, 10, offset);

        boxRef.current.style.marginTop = `${marginTop}vh`;
        boxRef.current.style.marginLeft = `${marginLeft}vw`;
        boxRef.current.style.width = `${width}vw`;
        boxRef.current.style.height = `${height}vh`;
        boxRef.current.style.transform = `scale(${scaleValue}) rotate(${rotation}deg)`;
        boxRef.current.style.fontSize = `${fontSize}vw`;
        boxRef.current.style.opacity = `${opacity}`;
        boxRef.current.style.transition = "transform 0.05s linear, font-size 0.05s linear, background-color 10s ease";
    });


    return (
        <div ref={boxRef} className='rounded flex items-center justify-center'>
            <motion.div
                className='h-full bg-space flex justify-center items-center sticky top-0'
            // style={{ backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)),url('https://www.shutterstock.com/image-vector/planets-nebula-background-pixel-art-600nw-2167054593.jpg')`, }}>
            >
                <div className='w-full text-white whitespace-nowrap heading'>
                    <h1 
                    style={{textShadow:`0 0 8px #00fff7, 0 0 20px #ff3df2`}}
                    className='border-b-10 transition-all active:translate-y-1 text-center border-2 mt-3 cursor-pointer text-[2vw] border-[#00fff7] p-3 rounded-2xl bg-blue-500 px-3'>Hi,there</h1>
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        style={{textShadow:`0 0 8px #00fff7, 0 0 20px #ff3df2`}}
                        className=' border-b-10 transition-all active:translate-y-1 text-center border-2 mt-3 cursor-pointer text-[2vw] border-[#00fff7] p-3 rounded-2xl bg-blue-500 px-3'>
                        {name.split("").map((char, index) => (
                            <motion.span
                                key={index}
                                initial={{ y: 40, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.08,
                                    type: "spring",
                                    stiffness: 200,
                                }}
                            >
                                {char}
                            </motion.span>
                        ))
                        }
                    </motion.h1>
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            duration: 1,
                            delay: name.length * 0.08 + 0.4,
                        }}
                        
                        style={{textShadow:`0 0 8px #00fff7, 0 0 20px #ff3df2`}}
                        className=' border-b-10 transition-all active:translate-y-1 text-center border-2 mt-3 cursor-pointer text-[2vw] border-[#00fff7] p-3 rounded-2xl bg-blue-500 px-3'>
                        {title.split("").map((char, index) => (
                            <motion.span
                                key={index}
                                initial={{ y: 40, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{
                                    duration: 0.5,
                                    delay: name.length * 0.08 + index * 0.06,
                                    type: "spring",
                                    stiffness: 200,
                                }}
                            >
                                {char}
                            </motion.span>
                        ))
                        }
                    </motion.h1>
                </div>

                {/* <motion.img
                        animate={{
                            rotate: 360,
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: 'easeInOut'
                        }}
                        src={planet}
                        className='scale-[30%] mt-[-20%] absolute z-50 ml-[30%] drop-shadow-[0_0_20px_#00ffff]'
                    /> */}
            </motion.div>
        </div>
    )
}