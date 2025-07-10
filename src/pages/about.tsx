import Head from "next/head";
import Image from "next/image";
import AchievementsBar from "@/components/ui/AchievementsBar";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { useEffect, useState } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

export default function About() {
  
  useEffect(() => {
    AOS.init({
      once: false, // Set to false to allow re-animation on scroll up/down
      duration: 2000,
    });
  }, []);

  return (
    
    <AuroraBackground className="min-h-screen py-16 px-6 md:px-20 flex items-center justify-center h-full">
    <section className="py-20 px-6 md:px-20 z-0">
      <Head>
        <title>About | අArt Events</title>
        <link rel="icon" href="/logo.png"/>
      </Head>
      <div className="grid md:grid-cols-2 gap-8 items-start pb-10">
        <h1 className="text-6xl font-bold mb-6 text-cyan-500 pb-10">About Us</h1>
        {/* Description */}
        <p className="text-white text-1xl">
              ඔබේ ආදරණීයයන්ගේ සිත්
              චමත්කාර හැඟුමින් පුරවා
              ඔබගේ සොඳුරු මතකයන් සදාතනිකව
              සිත්තම් කර දීමට අප
              සූදානම්...
              ජයග්‍රහන ඵලක
              උපහාර ඵලක
              උපන්දින
              සංවත්සර
              විවාහ දින සිහිවටන
              නිවෙස් අලංකරන ආදී බොහෝ දේ සමඟින්
              සුපුරුදු දෙයින් ඔබ්බට ගොස්
              නව්‍යතාවයෙන් සමරු තුළින්
              ඔබේ ආදරණීයයන් පුදන්නට
              එන්න අප හා එක්වන්න...........
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start pb-15">
        {/* Left Side Image */}
        <div className="md:col-span-2 bg-gray-100 p-0 rounded-xl relative w-full h-[200px] md:h-[500px]"
        data-aos="fade-up"
        data-aos-delay="0"
        data-aos-duration="1000">
          <Image
            src="/about1.jpg"
            alt="About us image"
            fill
            className="object-cover rounded-xl"
          />
        </div>

        {/* Right Side Content */}
        <div className="flex flex-col gap-6">
          

          {/* Info Card 1 */}
          <div className="bg-white-40 rounded-xl shadow p-6 border border-gray-200"
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="1000">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.png"
                alt="icon"
                width={80}
                height={260}
              />
              <div>
                <h3 className="font-semibold text-cyan-500">අArt Events</h3>
                <p className="text-white text-sm mt-1">
                  From weddings to birthdays, we specialize in crafting magic.
                </p>
                <Link href="https://www.facebook.com/profile.php?id=100063563927716">
                  <button className="px-3 py-1.5 mt-4 md:px-4 md:py-2 border border-cyan-500 text-cyan-500 rounded-full hover:bg-cyan-300 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white ">
                    View on Facebook
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Info Card 2 */}
          <div className="bg-gray-100 rounded-xl p-6 relative w-full h-[200px] md:h-[300px]"
          data-aos="fade-up"
          data-aos-delay="400"
          data-aos-duration="1000">
            <div className="flex justify-center">
              <Image
                src="/about.jpg"
                alt="icon"
                fill
                className="object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
      <AchievementsBar/>
    </section>
    </AuroraBackground>
  );
}
