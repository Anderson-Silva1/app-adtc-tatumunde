import HeroInfoSection from "@/components/template/HeroInfoSection";
import HeroSection from "@/components/template/HeroSection";
import Image from "next/image";
import Link from "next/link";
import { BiCalendar } from "react-icons/bi";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <HeroSection />

        <HeroInfoSection />

        <section className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-white text-black">
          <BiCalendar size={124} />
          <h2 className="text-2xl font-bold">Agenda Semanal</h2>
          <Link href="https://agenda-semanal-adtc-tatumunde.vercel.app/">
            <button className="bg-primary cursor-pointer rounded-2xl p-4 font-bold text-white">
              Ir para AGENDA
            </button>
          </Link>
        </section>

        <div className="bg-footer border-primary relative mt-16 flex min-h-screen w-full flex-col items-center justify-center space-y-8 border-b-2">
          <section>
            <div className="relative h-40 w-24">
              <Image
                src="/logos/bg-removed/logo-removebg.png"
                alt="logo-text-horizontal.png"
                fill
                className="object-cover"
              />
            </div>
          </section>
          <section>
            <p className="max-w-180 text-center font-mono italic md:text-4xl">
              “Fazer discípulos e conduzí-los a, amar, acolher e servir.”
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
