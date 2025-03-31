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
import { Navbar } from "@/components/navbar";
import Link from "next/link";


export default function Home() {
  const servicesIcon = [
    'Home-Assistant.png', 'chatwoot-botpress-bridge.png', 'flagsmith.png', 'imagor-local.png', 'offen-local-docker-backup.png',
    'ackee.png', 'chatwoot.png', 'flaresolverr.png', 'ombi.png',
    'activepieces.png', 'checkmk.png', 'focalboard.png', 'imgproxy.png', 'onlyoffice-documentserver.png',
    'actual.png', 'cockpit.png', 'ghostfolio.png', 'immich.png', 'openspeedtest.png',
    'affine.png', 'directus-mysql-redis.png', 'gitea.png', 'joomla.png', 'openvscode-server.png',
    'appsmith.png', 'docmost.png', 'grafana.png', 'joplin.png', 'organizr.png',
    'appwrite.png', 'evolution-api.png', 'hedgedoc.png', 'jupyter-tensorflow.png', 'outline.png',
    'authentik.png', 'excalidraw.png', 'heimdall.png', 'kanboard-sqlite.png', 'overseerr.png',
    'btcpayserver.png', 'fider.png', 'homarr.png', 'node-red.png', 'owncast.png',
    'cachet.png', 'filebrowser.png', 'homepage.png', 'ntfy.png', 'papercups.png',
    'calcom.png', 'filezilla.png', 'humhub.png', 'offen-docker-backup.png'
  ];

  const [services, setServices] = useState<Service[] | []>([])
  const supabase = useContext(SupabaseContext)

  useEffect(() => {
    if (!supabase) return

    const fetch = async () => {
      const ser = await getServices()
      setServices(ser)
    }

    fetch()
  }, [supabase])

  if (!services) return null

  useGSAP(() => {
    const service1 = gsap.utils.toArray(".services1")

    horizontalLoop(service1, {
      repeat: -1,
      speed: .8
    })

    const service2 = gsap.utils.toArray(".services2")

    horizontalLoop(service2, {
      repeat: -1,
      reversed: true,
      speed: .8
    })
  })

  return (
    <main className="font-ibmPlexSerif">
      <section className="relative min-h-screen">
        <header className="absolute top-5 w-full z-10">
          <Navbar />
        </header>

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

            <div className="mt-10 flex flex-col items-center gap-y-5">
              <Link href="/dashboard">
                <Button>
                  Start Deploying
                </Button>
              </Link>
              <Link href="https://www.producthunt.com/posts/helx?embed=true&utm_source=badge-featured&utm_medium=badge&utm_souce=badge-helx" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=944251&theme=light&t=1743401248252" alt="Helx - Deploy&#0032;your&#0032;self&#0045;hosted&#0032;applications&#0032;without&#0032;VPS | Product Hunt" width="250" height="54" /></Link>
            </div>
          </div>
          <div className="w-full mx-auto mt-20">
            <iframe className="w-full aspect-video rounded-3xl" src="https://www.youtube.com/embed/hojoxGfZt2E?si=wAX_JVeiaprh80fT" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="mt-40 container">
        <h2 className="text-5xl font-light text-center">
          Deploy your favorite “self-hosting” applications should be easy
        </h2>
        <p className="text-center mt-5 w-1/2 mx-auto">
          Click, click, click, and you're done. No more fiddling with configurations, no more setting VPS. Just click and go.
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

      <section className="mt-40 container">
        <div className="">
          <h2 className="text-5xl font-light">
            Support many “self-hosting” applications
          </h2>
          <p className="mt-5 md:w-1/2">
            Helx supports a wide range of self-hosting applications, so you can deploy your favorite apps with ease.
          </p>
        </div>

        <div className="mt-10 flex items-center *:px-3 overflow-x-clip w-full relative">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black via-transparent to-black z-10" />
          {
            servicesIcon.map((url) => (
              <Image
                key={url}
                className="services1 opacity-70"
                src={`/icons/${url}`}
                alt={""}
                width={100}
                height={100}
              />
            ))
          }
        </div>

        <div className="mt-10 flex items-center *:px-3 overflow-x-clip w-full relative">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black via-transparent to-black z-10" />
          {
            servicesIcon.map((url) => (
              <Image
                key={url}
                className="services2 opacity-70"
                src={`/icons/${url}`}
                alt={""}
                width={100}
                height={100}
              />
            ))
          }
        </div>
      </section>

      <section className="mt-40 container">
        <h2 className="text-5xl font-light text-right">
          Remove the limit of your “self-hosting”
        </h2>
        <p className="mt-5 md:w-1/2 text-right ml-auto">
          With Helx, you can deploy your projects without any restrictions. Scale freely, build endlessly.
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
            Ready to launch your “self-hosting” applications without limits?
          </h2>
          <p className="text-center mt-5 max-w-xl">
            Deploy your self-hosted applications with ease. No more fiddling with configurations, no more setting up VPS. Just click and go.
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

