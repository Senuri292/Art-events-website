import "@/styles/globals.css"; 
import 'aos/dist/aos.css';
import type { AppProps } from "next/app";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Layout from "@/components/Layout";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}

