import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import React from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import Head from "next/head";
import Link from "next/link";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};



export default function Home() {
  
  const dImages = ['/bg1.jpg', '/bg2.jpg', '/bg3.jpg', '/bg4.jpg', '/bg5.jpg'];
  const mImages = ['/bgm4.jpg', '/bgm2.jpg', '/bgm3.jpg', '/bgm1.jpg', '/bgm5.jpg'];
  
  const [current, setCurrent] = useState(0);
  //const [showMenu, setShowMenu] = useState(false);
  //const [isClient, setIsClient] = useState(false); 
  const [isMobile, setIsMobile] = useState(false);

  const images = isMobile ? mImages : dImages;
  {/*
  useEffect(() => {
    setIsClient(true); 
  }, []);
  */}

  // Detect mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768); // anything 768px or smaller is mobile
    };

    handleResize(); // set initially
    window.addEventListener("resize", handleResize); // update on resize

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <main className="font-sans">
      
      {/* Hero Section */}
      <section
        className="py-16 relative h-screen bg-cover bg-center transition-all duration-2000"
        style={{
          backgroundImage: `url('${images[current]}')`,
    
        }}
      >
        <Head>
            <title>Home | අArt Events</title>
            <link rel="icon" href="/logo.png"/>
        </Head>
        <div className="absolute inset-0 bg-black/40 "></div>
        
        

        <div className="relative z-10 flex flex-col items-start justify-center h-full px-6 md:px-20">
          <h1 className="text-white text-3xl md:text-5xl font-bold max-w-xl leading-snug">
            “ඔබත් එන්න ඇයත්  එක්ක අපේ මල් කොදෙව්වට,
          </h1>
          <h1 className="text-white text-3xl md:text-5xl font-bold max-w-xl leading-snug">
            ඒ සිහින දිනය මලින් සරසන්නට...”
          </h1>
          <p className="text-cyan-300 text-3xl mt-2 text-md font-bold">–අArt Events</p>
        </div>
 
      </section>
  
      

      {/* Services Section */}
      
        
      <AuroraBackground className="min-h-screen py-16 px-6 md:px-20 flex items-center justify-center h-full">
        <section className="py-16 px-6 md:px-20 text-center pb-24">
          <div className="grid gap-8 md:grid-cols-3 ">
          
            
            {/* Card 1 */}
            <motion.div
              variants={cardVariants}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ scale: 1.05, boxShadow: "0px 8px 24px rgba(0,0,0,0.2)" }}
              className="card-glow-border relative z-10 bg-black backdrop-blur-sm shadow-xl rounded-xl p-6 overflow-hidden w-full shadow-lg rounded-t-full w-full pb-10"
            >
              <div className="transform transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden rounded-xl rounded-t-full w-full h-[250px]">
                <Image
                  src="/w1.jpg"
                  alt="Wedding"
                  width={400}
                  height={250}
                  className="rounded-md object-cover w-full h-full"
                />
              </div>
              <h3 className="text-white mt-4 text-xl font-semibold mb-7">WEDDINGS</h3>
              {/*<p className="mt-2 text-sm text-gray-600">We can change your dream day.</p>*/}
              <Link href="/weddings" className="mt-5 mb-5 mx-5 px-4 py-3 border border-cyan-300 text-cyan-300 rounded-full hover:bg-cyan-800 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white">
                See Collections
              </Link>
            </motion.div>


            {/* Card 2 */}
            <motion.div
              variants={cardVariants}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ scale: 1.05, boxShadow: "0px 8px 24px rgba(0,0,0,0.2)" }}
              className="card-glow-border relative z-10 bg-black backdrop-blur-sm shadow-xl rounded-xl p-6 overflow-hidden w-full shadow-lg rounded-t-full w-full"
            >
              <div className="transform transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden rounded-xl rounded-t-full w-full h-[250px]">
                  <Image src="/b1.jpg" alt="Birthday" width={400} height={250} className="rounded-md object-cover w-full h-full" />
                </div>
                <h3 className="text-white mt-4 text-xl font-semibold mb-7">BIRTHDAYS</h3>
                {/*<p className="mt-2 text-sm text-gray-600">Quis blandit turpis cursus in. Vitae semper quis lectus nulla.</p>*/}
                <Link href="/bdays" className="mt-4 mx-5 px-4 py-3 border border-cyan-300 text-cyan-300 rounded-full hover:bg-cyan-800 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white">
                  See Collections
                </Link>
            </motion.div>
            

            {/* Card 3 */}
            <motion.div
              variants={cardVariants}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.7 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ scale: 1.05, boxShadow: "0px 8px 24px rgba(0,0,0,0.2)" }}
              className="card-glow-border relative z-10 bg-black backdrop-blur-sm shadow-xl rounded-xl p-6 overflow-hidden w-full shadow-lg rounded-t-full w-full"
            >
              <div className="transform transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden rounded-xl rounded-t-full w-full h-[250px]">
                <Image src="/wa1.jpg" alt="wood-arts" width={400} height={250} className="rounded-md object-cover w-full h-full" />
              </div>
              <h3 className="text-white mt-4 text-xl font-semibold mb-7">WOOD ARTS</h3>
              {/*<p className="mt-2 text-sm text-gray-600">Quis blandit turpis cursus in. Vitae semper quis lectus nulla.</p>*/}
              <Link href="/woodarts" className="mt-4 mx-5 px-4 py-3 border border-cyan-300 text-cyan-300 rounded-full hover:bg-cyan-800 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white">
                See Collections
              </Link>
            </motion.div>
          </div>
        </section>
      </AuroraBackground>

    </main>
  );
}
