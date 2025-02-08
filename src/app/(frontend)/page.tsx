import Aurora from "@/components/background/Aurora";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <section className="relative h-screen font-ibmPlexSerif">
        <div className="absolute inset-0 overflow-hidden">
          <Aurora colorStops={["#e11d48", "", "#b8252c"]} amplitude={.5} speed={1.5} />
        </div>
        <div className="container flex items-center justify-center min-h-screen relative">
          <div className="flex flex-col items-center">
            <h1 className="font-light text-5xl text-center">
              Unleash Your Digital Potential with Effortless Deployments
            </h1>
            <p className="text-center mt-5 font-medium">From development to production in just a few clicks.</p>

            <div className="mt-10 flex gap-x-5">
              <Button>
                Start Deploying
              </Button>
              <Button variant="secondary">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
