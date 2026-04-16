import SimpleGallery from "@/components/ui/simple-gallery";
import Head from "next/head";

const birthdayImages = Array.from({ length: 11 }, (_, i) => `/bdays/bdays${i + 1}.jpg`);

export default function BirthdaysPage() {
  return (
    
    <div className="min-h-screen pt-30">
      <Head>
        <title>Birthday Collection | අArt Events</title>
        <link rel="icon" href="/logo.png"/>
      </Head>
      <h1 className="text-center text-cyan-800 text-4xl font-bold py-6 pb-10">Birthdays</h1>
      <SimpleGallery images={birthdayImages} />
    </div>
  );
}
