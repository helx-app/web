"use client";

import Aurora from "@/components/background/Aurora";
import SpotlightCard from "@/components/SpotlightCard/SpotlightCard";
import { Button } from "@/components/ui/button";
import { ChartColumnIcon, CheckCircleIcon, CodeIcon, DatabaseIcon, GitBranchIcon, LayersIcon, UserIcon } from "lucide-react";
import Footer from "@/components/sections/Footer";
import { useContext, useEffect, useState } from "react";
import { Tables } from "@/types/database.types";
import { SupabaseContext } from "@/context/SupabaseContext";
import Image from "next/image";
import getServices from "@/lib/payload/getServices";
import { Media, Service } from "@/payload-types";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { horizontalLoop } from "@/lib/gsap/seamlessLoop";

export default function Home() {
  const [services, setServices] = useState<Service[] | []>([])
  const [supabase] = useContext(SupabaseContext)

  useEffect(() => {
    if (!supabase) return

    const fetch = async () => {
      const ser = await getServices()
      setServices(ser)
      console.log(ser)
    }

    fetch()
  }, [supabase])

  if (!services) return null

  useGSAP(() => {
    const service = gsap.utils.toArray(".services")

    horizontalLoop(service, {

    })
  })

  return (
    <main className="font-ibmPlexSerif">
      <section className="relative min-h-screen">
        <div className="absolute inset-0 overflow-hidden">
          <Aurora colorStops={["#cb1a41", "", "#cb1a41"]} amplitude={.5} speed={1.5} />
        </div>
        <div className="container min-h-screen relative pt-40">
          <div className="flex flex-col items-center">
            <h1 className="font-light text-5xl text-center max-w-xl mx-auto">
              Deploy your “self-host” app without the hassle of self-hosting
            </h1>
            <p className="text-center mt-10 max-w-md">
              Helx is a platform that allows you to deploy your self-hosted applications without the hassle of self-hosting. Just click, deploy, and go.
            </p>

            <div className="mt-10 flex gap-x-5">
              <Button>
                Start Deploying
              </Button>
              <Button variant="secondary">
                Learn More
              </Button>
            </div>
          </div>
          <div className="w-full aspect-video bg-white mx-auto mt-20 rounded-3xl">

          </div>
        </div>
      </section>

      <section className="mt-40 container">
        <h2 className="text-5xl font-light text-center">
          Deploy your favorite “self-hosting” applications should be easy
        </h2>
        <p className="text-center mt-5 w-1/2 mx-auto">
          Click, click, click, and you're done. No more fiddling with configurations, no more setting vps. Just click and go.
        </p>

        <div className="mt-20 grid md:grid-cols-3 gap-5">
          <SpotlightCard className="flex flex-col items-center gap-y-10" spotlightColor="rgba(203, 26, 65, 0.5)">
            <h2 className=" text-3xl text-center">
              Database hosting
            </h2>
            <DatabaseIcon size={100} className="size-full" strokeWidth={.15} />
            <p>
              Deploy a fully managed database in seconds. No setup, just click and go.
            </p>
          </SpotlightCard>
          <SpotlightCard className="flex flex-col items-center gap-y-10" spotlightColor="rgba(203, 26, 65, 0.5)">
            <h2 className=" text-3xl text-center">
              Application hosting
            </h2>
            <LayersIcon size={100} className="size-full" strokeWidth={.15} />
            <p>
              Launch your app effortlessly with built-in scaling and security.
            </p>
          </SpotlightCard>
          <SpotlightCard className="flex flex-col items-center gap-y-10" spotlightColor="rgba(203, 26, 65, 0.5)">
            <h2 className=" text-3xl text-center">
              Service hosting
            </h2>
            <CodeIcon size={100} className="size-full" strokeWidth={.15} />
            <p>
              Deploy and run any service with ease. Scalable, reliable, and hassle-free.
            </p>
          </SpotlightCard>
        </div>
      </section>

      <section className="mt-40">
        <div className="container">
          <h2 className="text-5xl font-light">
            Support many “self-hosting” applications
          </h2>
          <p className="mt-5 md:w-1/2">
            Helx supports a wide range of self-hosting applications, so you can deploy your favorite apps with ease.
          </p>
        </div>

        <div className="mt-10 flex gap-x-5 items-center overflow-x- w-screen">
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
          <Image
            className="services"
            src={"/api/media/file/WhatsApp%20Image%202024-11-21%20at%2011.39.43%20PM%20(2)-1.jpeg"}
            alt={"a"}
            width={100}
            height={100}
          />
        </div>
      </section>

      <section className="mt-40 container">
        <h2 className="text-5xl font-light text-right">
          Remove the limit of your “things”
        </h2>
        <p className="mt-5 md:w-1/2 text-right ml-auto">
          With Helx, your deployments evolve without limits. Scale effortlessly, adapt seamlessly, and grow infinitely—because a true helix never stops.
        </p>

        <div className="mt-10 grid md:grid-cols-4 gap-10">
          <div>
            <GitBranchIcon size={100} className="size-14 stroke-primary border-primary border-2 rounded-xl p-2 mb-5" strokeWidth={1} />
            <h3 className="text-xl mb-5">
              Unlimited deployments
            </h3>
            <p>
              Deploy as many projects as you need, without restrictions. Scale freely, build endlessly.
            </p>
          </div>
          <div>
            <ChartColumnIcon size={100} className="size-14 stroke-primary border-primary border-2 rounded-xl p-2 mb-5" strokeWidth={1} />
            <h3 className="text-xl mb-5">
              Unlimited resources
            </h3>
            <p>
              Store more, build bigger—no disk space limits holding you back.
            </p>
          </div>
          <div>
            <DatabaseIcon size={100} className="size-14 stroke-primary border-primary border-2 rounded-xl p-2 mb-5" strokeWidth={1} />
            <h3 className="text-xl mb-5">
              Unlimited DB usage
            </h3>
            <p>
              Store, query, and scale your databases without worrying about caps or constraints.
            </p>
          </div>
          <div>
            <UserIcon size={100} className="size-14 stroke-primary border-primary border-2 rounded-xl p-2 mb-5" strokeWidth={1} />
            <h3 className="text-xl mb-5">
              Unlimited users
            </h3>
            <p>
              Collaborate without limits—add as many team members as your project requires.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-40 container flex items-center justify-center">
        <div className="flex flex-col items-center">
          <h2 className="text-5xl font-light text-center">
            Ready to launch your “things” without limits?
          </h2>
          <p className="text-center mt-5">
            Deploy your projects effortlessly. No hassle, no waiting—just click, launch, and scale.
          </p>
          <Button className="mt-5">
            Start Deploying
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
