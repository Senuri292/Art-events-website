import SimpleGallery from "@/components/ui/simple-gallery";
import Head from "next/head";

const woodartImages = Array.from({ length: 10 }, (_, i) => `/woodart/woodart${i + 1}.jpg`);

export default function WoodartsPage() {
  return (   
        <div className="min-h-screen pt-30">
          <Head>
            <title>Wood Art Collection | අArt Events</title>
            <link rel="icon" href="/logo.png"/>
          </Head>
            <h1 className="text-center text-cyan-800 text-4xl font-bold py-6 pb-10">Wood Arts</h1>
            <SimpleGallery images={woodartImages} />
        </div>
  
  );
}
