import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
export default function ContactForm() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_ytdzf3a', 'template_68kctm6', form.current, {
        publicKey: 'KdjFlKyVSaSARo0_P',
      })
      .then(
        () => {
          alert('SUCCESS!');
          form.current.reset();
          // window.location.reload();
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  return (
    <div className="flex flex-col md:flex-row items-center mt-5">
      {/* <div className="w-screen h-screen absolute z-10 bg-cover bg-center" style={{ backgroundImage: `url(${bgimage})` }}></div> */}
      <form ref={form} onSubmit={sendEmail} className=" flex flex-col gap-3 w-[70vw] sm:w-[30rem] h-92 bg-[#F2F2F2] py-[25px] px-[50px] rounded-[10px] z-30">
        <h1 className='text-[#1A1A1A] !text-[35px] sm:text-[100%] text-center'>Send Email</h1>
        <input className='focus:outline-1 focus:outline-gray-100 rounded bg-[#b4b4b4] placeholder-[#1A1A1A] text-[#1A1A1A] p-1 pl-2' placeholder='Name' type="text" name="name" />
        <input className='focus:outline-1 focus:outline-gray-100 rounded bg-[#b4b4b4] placeholder-[#1A1A1A] text-[#1A1A1A] p-1 pl-2' placeholder='Email address' type="email" name="email" />
        <textarea name="message" className="focus:outline-1 focus:outline-gray-100 bg-[#b4b4b4] placeholder-[#1A1A1A] text-[#1A1A1A] rounded p-1 pl-2 h-20" placeholder='Message...' />
        <input className='bg-[#6C63FF] rounded py-2' type="submit" value="Send" />
      </form>
      <motion.div
        className="w-1/2 h-92 text-4xl flex justify-center items-center -rotate-10 before:content-['{'] before:mr-2 before:text-9xl after:content-['}'] after:ml-2 after:text-9xl">
        <div className="content">
          <div className="content__container">
            {/* <p className="content__container__text">
              Socials
            </p> */}
            <ul className="content__container__list ml-3 flex flex-col gap-3 mt-3">
              <a href='https://github.com/SMHassanNadeem'><li className="cursor-pointer">Github</li></a>
              <a href='https://www.linkedin.com/in/syed-muhammad-hassan-2678a2378?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'><li className="cursor-pointer">Linkedin</li></a>
              <a href='mailto:hassan64us@gmail.com'><li className="cursor-pointer">Gmail</li></a>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};