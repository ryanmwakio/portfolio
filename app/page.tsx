import Hero from "@/components/Hero";
import Flagship from "@/components/mova/Flagship";
import About from "@/components/About";
import Work from "@/components/Work";
import Conversation from "@/components/Conversation";
import Process from "@/components/Process";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Flagship />
      <About />
      <Work />
      <Conversation />
      <Process />
      <Stack />
      <Contact />
    </main>
  );
}
