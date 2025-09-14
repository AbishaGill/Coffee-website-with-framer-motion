import React, { useState } from "react";
import BgImage from "../assets/bg-slate.png";
import CoffeeMain from "../assets/black.png";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const bgImage = {
  backgroundImage: `url(${BgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

const Hero = () => {
  const [sidebar, setSidebar] = useState(false);
  return (
    <main style={bgImage}>
      <section className="relative min-h-[750px]">
        <div className="container mx-auto max-w-screen-xl px-4">
          {/* Navbar Section */}
          <Navbar sidebar={sidebar} setSidebar={setSidebar} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center min-h-[850px]">
            {/* {text content section} */}
            <div className="text-lightOrange mt-[100px] md:mt-0 p-4 space-y-16 relative">
              <motion.h1
                initial={{ opacity: 0, y: -100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 1,
                }}
                className="text-7xl font-bold  leading-tight text-center md:text-left"
              >
                Black Tumbler
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 1.2,
                }}
                className="relative"
              >
                <div className="px-6 md:px-10 relative z-[-1]-y-4">
                  <h1 className="text-2xl">Black LifeStyle Lovers,</h1>
                  <h1 className="text-sm opacity-55 leading-relaxed">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    Dolore vero nesciunt veniam modi et rem, recusandae sint
                    velit natus voluptates tenetur pariatur.
                  </h1>
                  <div className="absolute -top-6 left-0 w-[250px] h-[190px] bg-gray-700/25 z-0 "></div>
                </div>
              </motion.div>
            </div>
            {/* {Hero image section} */}
            <div className="relative ">
              <motion.img
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{once: true}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.4,
                }}
                src={CoffeeMain}
                className="relative z-40 h-[400px] md:h-[700px] img-shadow "
              />
              {/* {orange circle ring} */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.8,
                }}
                className="h-[180px] w-[180px] absolute top-24 -right-16 border-primary rounded-full z-10 border-[20px]"
              ></motion.div>
              {/* big text section */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.8,
                }}
                className="absolute -top-20 left-[200px] z-[1]"
              >
                <h1 className="text-[140px] sm:scale-150 lg:scale-140 font-bold text-darkGray/40 leading-none">
                  Black Tumbler
                </h1>
              </motion.div>
            </div>
            {/* {Third div section} */}
            {/* <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 1.2,
              }}
              className="text-lightOrange mt-10 md:mt-0 p-4 flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-6"
            >
              <div className="relative">
                <div className="relative z-10 space-y-4">
                  <h1 className="text-2xl">Black Tumbler</h1>
                  <h1 className="text-sm opacity-55 leading-tight ml-14 ">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Saepe eos ipsum labore, sunt repellendus maxime molestiae
                    doloribus provident tempore impedit beatae ad, cumque,
                    architecto assumenda ex voluptatem vero sapiente natus.
                  </h1>
                </div>
                <div className="absolute -top-3.5 md:mt-0 -right-10 w-[250px] lg:h-[190px] sm:h-[130px]  bg-darkGray/50"></div>
              </div>
            </motion.div> */}
          </div>
        </div>
        {/* side bar section */}
        {sidebar && (
          <motion.div
            initial={{ x: "100%" }}
            whileInView={{ x: 0 }}
            className="absolute top-0 right-0 w-[140px] h-full bg-gradient-to-b from-primary/80 to-primaryDark/80 backdrop-blur-sm z-50"
          >
            <div className="w-full h-full flex justify-center items-center">
              <div className="flex flex-col justify-center items-center gap-6 text-white">
                {/* line */}
                <div className="w-[1px] h-[70px] bg-white"></div>
                {/* social Icons */}
                <div className="inline-block p-2 rounded-full cursor-pointer border  border-white">
                  <FaFacebookF className="text-2xl" />
                </div>
                <div className="inline-block p-2 rounded-full cursor-pointer border  border-white">
                  <FaTwitter />
                </div>
                <div className="inline-block p-2 rounded-full cursor-pointer border  border-white">
                  <FaInstagram />
                </div>

                <div className="w-[1px] h-[70px] bg-white"></div>
              </div>
            </div>
          </motion.div>
        )}
      </section>
    </main>
  );
};

export default Hero;
