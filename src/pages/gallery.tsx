

// pages/gallery.tsx

import {
  ContainerAnimated,
  ContainerScroll,
  ContainerStagger,
  ContainerSticky,
  GalleryCol,
  GalleryContainer,
} from "@/components/ui/animated-gallery";

import { AuroraBackground } from "@/components/ui/aurora-background";
import Head from "next/head";
import Link from "next/link";


const IMAGES_1 = [
  "/gallery/gallery1.jpg",
  "/gallery/gallery2.jpg",
  "/gallery/gallery3.jpg",
  "/gallery/gallery4.jpg",
]
const IMAGES_2 = [
  "/gallery/gallery5.jpg",
  "/gallery/gallery6.jpg",
  "/gallery/gallery7.jpg",
  "/gallery/gallery8.jpg",
]
const IMAGES_3 = [
  "/gallery/gallery9.jpg",
  "/gallery/gallery10.jpg",
  "/gallery/gallery11.jpg",
  "/gallery/gallery12.jpg",
]

export default function GalleryPage() {
  return (
    <AuroraBackground className="min-h-screen py-16 px-6 md:px-20 flex items-center justify-center h-full overflow-x-hidden overflow-y-hidden">
    <div className="relative pt-10">
      <Head>
        <title>Gallery | අArt Events</title>
        <link rel="icon" href="/logo.png"/>
      </Head>
      <ContainerStagger className="relative z-[10] place-self-center px-6 pt-12 text-center mb-8 md:-mb-12">
        <ContainerAnimated>
          <h1 className="font-serif text-6xl font-extralight md:text-6xl text-white">
            අArt{" "}
            <span className="text-cyan-500">Events</span>
          </h1>
        </ContainerAnimated>
        <ContainerAnimated className="my-4">
          <p className="leading-normal tracking-tight text-muted-foreground md:text-2xl text-center text-white px-7">
            Adventure in Art
            <br />
           “ඔබත් එන්න ඇයත්  එක්ක අපේ මල් කොදෙව්වට, ඒ සිහින දිනය මලින් සරසන්නට...”
          </p>
        </ContainerAnimated>
        <div className="pt-5">
          <Link href="/weddings" className="mt-4 mx-5 px-4 py-3 border border-cyan-300 text-cyan-300 rounded-full hover:bg-cyan-800 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white">
            Weddings
          </Link>
          <Link href="/bdays" className="mt-4 mx-5 px-4 py-3 border border-cyan-300 text-cyan-300 rounded-full hover:bg-cyan-800 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white">
              Birthdays
          </Link>
          <Link href="/woodarts" className="mt-4 mx-5 px-4 py-3 border border-cyan-300 text-cyan-300 rounded-full hover:bg-cyan-800 hover:text-white transition active:bg-cyan-500 active:text-white focus:bg-cyan-400 focus:text-white">
              Woodart
          </Link>
        </div>
      </ContainerStagger>

      <div
        className="pointer-events-none absolute z-10 h-[70vh] w-full"
        style={{
          background: "linear-gradient(to right, gray, rebeccapurple, darkblue)",
          filter: "blur(84px)",
          mixBlendMode: "screen",
        }}
      />

      <ContainerScroll className="relative h-fit min-h-screen">
        <ContainerSticky className="h-fit min-h-screen py-12">
          <GalleryContainer>
            <GalleryCol yRange={["-10%", "2%"]} className="md:-mt-2">
              {IMAGES_1.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt="gallery item"
                  className="aspect-video block w-full rounded-md object-cover shadow"
                />
              ))}
            </GalleryCol>
            <GalleryCol className="mt-8 md:mt-[-50%]" yRange={["15%", "5%"]}>
              {IMAGES_2.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt="gallery item"
                  className="aspect-video block w-full rounded-md object-cover shadow"
                />
              ))}
            </GalleryCol>
            <GalleryCol yRange={["-10%", "2%"]} className="md:-mt-2">
              {IMAGES_3.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt="gallery item"
                  className="aspect-video block w-full rounded-md object-cover shadow"
                />
              ))}
            </GalleryCol>
          </GalleryContainer>
        </ContainerSticky>
      </ContainerScroll>
    </div>
    </AuroraBackground>  
  );  
}
