import Head from "next/head";
import { meta } from "../content_option";
import { anton, spaceGrotesk } from "../styles/fonts";
import "../index.css";
import "../styles/animations.css";

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style jsx global>{`
        :root {
          --font-display: ${anton.style.fontFamily};
          --font-body: ${spaceGrotesk.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
