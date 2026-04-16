import SimpleGallery from "@/components/ui/simple-gallery";
import Head from "next/head";

const weddingImages = Array.from({ length: 15 }, (_, i) => `/weddings/weddings${i + 1}.jpg`);

export default function WeddingsPage() {
  return (   
        <div className="min-h-screen pt-30">
          <Head>
            <title>Wedding Collection | අArt Events</title>
            <link rel="icon" href="/logo.png"/>
          </Head>
            <h1 className="text-center text-cyan-800 text-4xl font-bold py-6 pb-10">Weddings</h1>
            <SimpleGallery images={weddingImages} />
        </div>
  
  );
}
