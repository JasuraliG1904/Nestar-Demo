// @ts-ignore — TypeScript has no declaration for this Next.js CSS side-effect import.
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
