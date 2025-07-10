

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
import Image from "next/image";

const IMAGES_1 = [
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/493900928_1232798465515606_8426887743098516091_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFM1YewinVp_mqyMDLSSluzqjKZxVj_v5uqMpnFWP-_m7yNYBJv33j3O-yptjPhNIe2Due7bZIP2Xj_A0KSh4Dp&_nc_ohc=iGOVQklYxMkQ7kNvwECluhq&_nc_oc=AdlG892Kd4XVgPce_DVjcVoCFj7nlDnDDag3KD0rqSdV6ds7SUzYAna6nsVIzBMt9io&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=MsxAYuocTjraFIwgB3Uy0w&oh=00_AfTqQHkmVcWjCcsSipHE7pgMFlkXNP85BKGCC1xBC_P_Yg&oe=68740C30",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/494128286_1232798448848941_7021581049399987108_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGHbZ9rGivoYrFNhNQfqW7u4vM1F9d4C4Di8zUX13gLgNo-FJoMLBu1A8ZZ0AK8MkEd91HNr6qRnF2uIy1DSEwk&_nc_ohc=fOnZdRVV1qMQ7kNvwGda5yG&_nc_oc=Adku5Fb9eMtM2edk8c8l89hIEIi858weLN8OAu8FSoS1IX13fpuV9NLHPWYHS1ROpmw&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=PcFpS77LwjK8hf_DLwdyMw&oh=00_AfRznxSsHMXvDmCOSUsHNmIEp4WMNnyMdiqUBOUIArxv5Q&oe=68741E01",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/493289580_1230987202363399_6321849422704568128_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGyV2P_bqMrHimOS45PERU0FRdJG5BUYwAVF0kbkFRjACk8fqc2hsJU1VidHlL8hiv2UP0fYQyLvC8Z5Rf4Ulqw&_nc_ohc=8kOOtbp7XdQQ7kNvwEXFosJ&_nc_oc=Adkyl5Jih2Sfr6GNGX7cldzsQJ-k7gRDnGmPprizdmj3bV_5rK0kXJTIiXR6Qg6E62s&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=_5o3d6SNVspsQP62yuoh1Q&oh=00_AfTaQP0i-TXaX0dmurm5yOBx6Gm2obiYCJ-Hk5NWSS2cDw&oe=6874215D",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/492818243_1230987305696722_5432850071643215301_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFHrZG9QHdsz_X_-yx2-u870Ll3L1TQY6rQuXcvVNBjqnOnfIMTPurb-b2OLeckjdy81-hH7Xm1K4machrydz4e&_nc_ohc=fMKFJMh7fDEQ7kNvwFDzpkm&_nc_oc=Adn4gcXqRrQk3xx3Au_87wekJYNqIYqPMMadGemnAM9djpLHGY10FkxWQm_oti4tqMU&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=Ox0FJA-BlK_Kb51yvScHYQ&oh=00_AfRRRk7fVDSh4EC_L0BvwziovG59Y3CEQsKCPKksikclMA&oe=6874147C",
]
const IMAGES_2 = [
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/492799824_1230987049030081_2515079863554156565_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEMVfRjmnSDNi-HqatelRTswy8jKUQwdkHDLyMpRDB2QXAL6UYcxuuHUmpjbEC1a6SY1PimQXFZ0xvsr0bvb3su&_nc_ohc=fRvRJxE-lbQQ7kNvwFCSPsP&_nc_oc=AdmXCJkHs6sCmBfHYgh_8Z25sBDZUhAXmteoX9aUpV8iugyS4I4dgBFZPbC8TC9kxFY&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=GM5r2Ai8K7AZCjztENdyVA&oh=00_AfSrs9eesW7ZYNHFuFKyfJUfPbKlTXD9TbjmuX2eZQDYLQ&oe=687434EB",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/491440070_1223418553120264_2459581539241786501_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHEwBTHD605R0WoIUSTBWTMXTpD1Qlk6LhdOkPVCWTouDvfkdGcTXEYd9sS1z5Fns3N_5UmbPDcKPeRtvOY52go&_nc_ohc=IN1SNwEGntoQ7kNvwGf6Th_&_nc_oc=Adk901bSPwoHXFKgN6BIevgS2b7nh94COwS4WSdphhuWVANSsBDyQXy0AMQkuKC2Esw&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=66SAqHb1Q-Cm1v5xSZglEg&oh=00_AfQxhKiHAmbYOw40WE3wfcbld5568NXk6diDowJ0fmmlHQ&oe=68741B47",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/491373764_1223418446453608_4773736413937485590_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHMBvTXJ5kCJVLvKT-ou5thrLVOivEwBsOstU6K8TAGw4D-8_DeoXFiDAC0_3usLIwYIjMowsIqWaItVP7hcyJI&_nc_ohc=Q4oAVnzv6-kQ7kNvwGohS-x&_nc_oc=AdnMLH_As-wek3mc-CZj6T9Xy6iv5a0niW9wUxQrIjii_ruXpDtdD1cLNeKW2TXp9XY&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=Fe1jsRfo7D6rNOv-arRt3w&oh=00_AfQ6DIAfHIaFWuh-mtlNLqsNDeFkP2ADx_ITNak03XyYuQ&oe=687438D9",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/490851347_1221642276631225_5642081627629350978_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHavvcQ76BfrPVMlmXuNk1jjyOJ6LakqjOPI4notqSqM91Ly-8kXD-XmksfTxGQ5gDuAs-jlclbUBkPYbUkhgHA&_nc_ohc=ynkkuTTBmm8Q7kNvwGjGeBr&_nc_oc=AdnOba0GT63ESC4CmBPdHj_pQwUT-YPYaQIk4DbSMTGXHO0Ux_lFITvFZoC8b-KN7Yk&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=BCEDKN5f5DTIw8lK_ZMe5Q&oh=00_AfTvBlXwx6at8CktpIDkNeFuCxqL8wK4kMz-_JMsEoI1vw&oe=68740678",
]
const IMAGES_3 = [
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/490769024_1221642349964551_374588894656855807_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEFLGgLcxZrZHFUQd5BCmkfHzNLg3atncgfM0uDdq2dyJxXl1GYPE_xtbsZuPBeGzVAbR_yMEy1zJ1WBuAqPEC1&_nc_ohc=Od5LLp6ZhSEQ7kNvwEfpJMc&_nc_oc=Adm6LJ5lZRfF0WnpkZnff7RDMIMhAixwGAVgRPeN8sXgozmqB7uARnoFsbyam2gRHeI&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=F6dz9GBI_R92oJd3mY04Fw&oh=00_AfTU7wJdUZAXia2GVrf4gsgdc1n9pHNcDevolvZqnTL1Mw&oe=68740F7D",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/490953632_1221284103333709_644093237554697856_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGA2vEZKYC-xVtx145ZE7QLj0ihEGO1poKPSKEQY7WmgrRd9e0hW1iMSQYrHv5WqcndsWbIrCiX--Ww0n4aNH9Q&_nc_ohc=81eV23uK1_YQ7kNvwFvv2TK&_nc_oc=Adm-jsDEandHUVl9FOkl1-75IlhIIDFzJBz-H-nT5J4FM1f1GGFE-3UxXIWitleFrLE&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=6w0gF3Fa5A9tNhzSTn18Rw&oh=00_AfRkYckLJxVNwx3lrVuZwUkgPglhpvoQxeTMidduk0ekSA&oe=68742C15",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/490916812_1221283926667060_337680190663210991_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFHvwxmcZ6itYaQPbVsNSw54UBM5LeyvIjhQEzkt7K8iCnBtUbms75GIlez3Qk5vVGM9cvkt7CNIH07JuxuoLbO&_nc_ohc=wQIidJ1OpbwQ7kNvwFNPm-K&_nc_oc=AdkQaU5IGOfhBmz_s5knkdI4dFaTpHhldVkA38hsdYXdZqW7tRSa-S1VAew7-lOFNfg&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=dcMOHxA4Y8sg01jJafrxZA&oh=00_AfS7Dz9iJW63hK-5Z2cBmc7E8d-9pHNpyM5Fx2qxLHSsxg&oe=68742924",
  "https://scontent.fcmb1-2.fna.fbcdn.net/v/t39.30808-6/489407414_1214271507368302_2829968789048178419_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeErZkyg4dU6bAFYnx8GRwWb0tTdcOEYD_zS1N1w4RgP_HPORy7RROEVa7TUvpEw-QLiZtOCg61kGLUTYKgdijfZ&_nc_ohc=ZW24RQqfFLwQ7kNvwHShxjB&_nc_oc=AdkFCWS2UIKOakqXj4sCx07us1VWjSK2adm0Anj6LSNYHEWIZRZmwt-mEC_15Jcj7Zo&_nc_zt=23&_nc_ht=scontent.fcmb1-2.fna&_nc_gid=eZyGTZPozxsTIHOXUBIXQA&oh=00_AfT2EdjXKueuNG2QbbWvvo8oUQUVizcpnlm_4h26Pt0oMg&oe=68742E76",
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
          <p className="leading-normal tracking-tight text-muted-foreground text-2xl text-white">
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
                <Image
                  key={idx}
                  src={url}
                  alt="gallery item"
                  className="aspect-video block w-full rounded-md object-cover shadow"
                />
              ))}
            </GalleryCol>
            <GalleryCol className="mt-8 md:mt-[-50%]" yRange={["15%", "5%"]}>
              {IMAGES_2.map((url, idx) => (
                <Image
                  key={idx}
                  src={url}
                  alt="gallery item"
                  className="aspect-video block w-full rounded-md object-cover shadow"
                />
              ))}
            </GalleryCol>
            <GalleryCol yRange={["-10%", "2%"]} className="md:-mt-2">
              {IMAGES_3.map((url, idx) => (
                <Image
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
