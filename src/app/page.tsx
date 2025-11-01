import Blog from "@/components/Blog";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Video from "@/components/Video";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Onderwijs & Sportontwikkelingsdiensten",
  description: "Gespecialiseerd in onderwijs voor hoogbegaafde kinderen, professionele ontwikkeling van sportclubs en intelligentiebeoordelingstesten.",
  // other metadata
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Services />
      <Video />
      <Blog />
      <Contact />
    </>
  );
}
