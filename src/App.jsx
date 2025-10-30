import './App.css'
import { Canvas, useFrame } from '@react-three/fiber'
import ArcadeContainer from './ArcadeContainer'
import { Scroll, ScrollControls, useGLTF, useScroll } from '@react-three/drei'
import ArcadeHtml from './arcadeHtml'
import { Suspense, useRef } from 'react'
import * as THREE from "three"
import Page2 from './page2'
import { motion } from 'motion/react'
import ecommerceSS from './assets/ecommerce.png'
import chatAppSS from './assets/chat-app.png'
import ContactForm from './ContactForm'

import { Loader } from '@react-three/drei'


function App() {
  const stairsRef1 = useRef()
  const stairsRef2 = useRef()
  const stickyRef1 = useRef()
  const stickyRef2 = useRef()
  const stickyRef3 = useRef()
  // const stickyRef4 = useRef()

  function mapRange(value, inMin, inMax, outMin, outMax) {
    const t = Math.min(Math.max((value - inMin) / (inMax - inMin), 0), 1)
    return THREE.MathUtils.lerp(outMin, outMax, t)
  }

  function ZoomController() {
    const scroll = useScroll()
    useFrame((state) => {
      const offset = scroll.offset // 0 → 1 based on scroll

      // if (stairsRef1.current) {
      //   const marginLeft1 = THREE.MathUtils.lerp(0, 50, offset);
      //   stairsRef1.current.style.marginLeft = `${marginLeft1}vh`
      // }

      // if (stairsRef2.current) {
      //   const marginLeft2 = THREE.MathUtils.lerp(0, 25, offset);
      //   stairsRef2.current.style.marginLeft = `${marginLeft2}vh`
      // }

      // if(stickyRef1.current){
      //   const marginTop = mapRange(offset, 0.86, 1, 0, 65)
      //   stickyRef1.current.style.marginTop = `${marginTop}vh`
      // }
      // if(stickyRef2.current){
      //   const marginTop = mapRange(offset, 0.86, 1, 0, -50)
      //   stickyRef2.current.style.marginTop = `${marginTop}vh`
      // }
      // if(stickyRef3.current){
      //   const marginTop = mapRange(offset, 0.86, 1, 0, 65)
      //   stickyRef3.current.style.marginTop = `${marginTop}vh`
      // }
      // if(stickyRef4.current){
      //   const marginTop = mapRange(offset, 0.86, 1, 0, -50)
      //   stickyRef4.current.style.marginTop = `${marginTop}vh`
      // }

      const newFov = THREE.MathUtils.lerp(3, 45, offset) // zoom out
      state.camera.fov = newFov

      const newZ = THREE.MathUtils.lerp(300, 500, offset)
      state.camera.position.set(0, 200, newZ)
      state.camera.lookAt(0, 0, 0)

      // if (!canvasRef.current) return;
      // const opacity = THREE.MathUtils.lerp(1, 0, offset);
      // canvasRef.current.style.opacity = `${opacity}`;

      state.camera.updateProjectionMatrix() // required to apply change
    })

    return null
  }

  const logos = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/512px-HTML5_logo_and_wordmark.svg.png",
    "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
    "https://static.vecteezy.com/system/resources/previews/027/127/463/non_2x/javascript-logo-javascript-icon-transparent-free-png.png",
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/2560px-Tailwind_CSS_Logo.svg.png",
    "https://img.icons8.com/?size=512&id=gFw7X5Tbl3ss&format=png",
    "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/supabase.webp",
    "https://img.icons8.com/color/512/google-firebase-console.png",
    "https://files.svgcdn.io/logos/react-query-icon.png",
    "https://images.seeklogo.com/logo-png/44/2/framer-motion-logo-png_seeklogo-446185.png"
  ];

  return (
    <div className='w-full h-screen'>
      <Suspense fallback={<Loader />}>
      <Canvas camera={{ fov: 3, position: [0, 200, 300] }}>
        <ambientLight intensity={2} />
        <directionalLight position={[10, 10, 5]} intensity={3} />
        <ScrollControls pages={6.8}>
          <ZoomController />
          <Scroll>
            <ArcadeContainer />
          </Scroll>

          <Scroll html>
            <div className="relative h-full">
              <div className='h-full relative w-screenflex justify-center items-center w-screen'>
                <div className='relative w-[50vw]'>
                  <ArcadeHtml />
                </div>
                <div ref={stairsRef1} className='bg-[#223] w-full h-[auto] relative mt-[220vh] text-white font-mono'>
                  <Page2 />
                </div>
                {/* [mask-image:linear-gradient(to_right,transparent_0%,white_5%,white_90%,transparent_100%)] */}
                <div
                  ref={stairsRef2}
                  className="bg-[#223] p-[5vh] overflow-hidden w-screen h-[200px] relative text-white font-mono"
                >
                  <h1 className="text-center text-white border-dashed border-b mb-4">SKILLS</h1>

                  <div className="relative flex overflow-hidden w-full">
                    <motion.div
                      className="flex gap-10 w-max"
                      animate={{ x: ["0%", "-50%"] }}
                      transition={{
                        duration: 10,
                        ease: "linear",
                        repeat: Infinity,
                      }}
                    >
                      {/* Duplicate the logos for continuous scroll */}
                      {[...logos, ...logos].map((logo, i) => (
                        <img
                          key={i}
                          src={logo}
                          alt="tech logo"
                          className="w-[100px] h-[100px] object-contain drop-shadow-[0_0_4px_#00faff]"
                        />
                      ))}
                    </motion.div>
                  </div>
                </div>
                <div ref={stickyRef1} className='p-[5vh] mr-0 w-full h-50 relative top-0 mt-0 bg-[#223] text-white font-mono'>
                  <h1 className='text-center text-white border-dashed border-b pb-2'>PROJECTS</h1>
                  <p className='text-center pt-9'>
                    There are some of my projects.
                  </p>
                </div>
                <div ref={stickyRef2} className='p-[5vh] mr-0 w-full h-[25vh] sm:h-[30vh] md:h-160 relative top-0 mt-0  bg-[#223] text-white font-mono'>
                  <h1 className='text-center text-white border-dashed border-b pb-2'>ECOMMERCE</h1>
                  <a href='https://ecommerce-gucci-clone.web.app/'>
                    <div className="relative w-full pt-3 rounded-2xl overflow-hidden group">
                      <img
                        src={ecommerceSS}
                        alt=""
                        className="w-full rounded-2xl object-cover brightness-55 group-hover:brightness-20 transition duration-300 hover:cursor-pointer"
                      />
                      <p className='relative -top-100 w-1/2 ml-[45vw] text-right opacity-0 group-hover:opacity-100'>
                        E-commerce web app. <br />Secure dashboard, smooth UI, and fully functional product flow
                        <br />UI inspired by a fashion brand GUCCI.
                        <br /> — built from scratch.
                      </p>
                    </div>
                  </a>
                </div>
                <div ref={stickyRef3} className='p-[5vh] mr-0 w-full h-[25vh] sm:h-[30vh] md:h-160 relative top-0 mt-0  bg-[#223] text-white font-mono'>
                  <h1 className='text-center text-white border-dashed border-b pb-2'>CHAT APP</h1>
                  <a href='https://first-auth-4afb6.web.app/'>
                    <div className="relative w-full pt-3 rounded-2xl overflow-hidden group">
                      <img
                        src={chatAppSS}
                        alt=""
                        className="w-full rounded-2xl object-cover brightness-55 group-hover:brightness-20 transition duration-300 hover:cursor-pointer"
                      />
                      <p className='relative -top-100 w-1/2 ml-[45vw] text-right opacity-0 group-hover:opacity-100'>
                        Realtime Chat App — Fullstack Project
                        Built a secure and interactive chat application using React, Firebase, TailwindCSS, and Material UI. In this app:
                        Connect instantly with any registered user
                        Chats are private between sender and receiver
                        Clean and intuitive UI/UX design for smooth user experience.
                      </p>
                    </div>
                  </a>
                </div>
                {/* <div ref={stickyRef4} className='p-[5vh] mr-0 w-full h-100 sticky top-0 mt-0 bg-amber-900 text-white font-mono'>
                  <h1 className='text-center text-white border-dashed border-b pb-2'>RESUME</h1>
                </div> */}

                <div className='p-[10vh] mr-0 w-full h-auto md:h-[40rem] relative top-0 mt-0 bg-[#223] text-white font-mono'>
                  <h1 className='text-center text-white border-dashed border-b pb-2'>CONTACT</h1>
                  <ContactForm />
                </div>

                {/* FOOTER */}
                <div className='p-[5vh] mr-0 w-full min-h-[42vh] relative top-0 mt-0 bg-[#223] text-white font-mono'>
                  <h1 className='text-center text-white border-dashed border-b pb-2'>FOOTER</h1>
                </div>
              </div>
            </div>
          </Scroll>
        </ScrollControls>
      </Canvas>
      </Suspense>
      <Loader 
      containerStyles={{ background: '#111' }} 
      innerStyles={{ color: 'white' }} 
      barStyles={{ background: 'white' }} 
      dataInterpolation={(p) => `${p.toFixed(0)}%`} 
      initialState={(active) => active} />
    </div>
  )
}

export default App