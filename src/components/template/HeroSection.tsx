import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative max-h-screen min-h-screen">
      <Image
        src="/images/reconstrucao-novo-templo.avif"
        alt="Reconstrução do novo templo"
        fill
        className="object-fill"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
        <p className="bg-background/40 max-w-2xl rounded-2xl p-4 font-mono text-sm text-white backdrop-blur-sm sm:text-xl md:text-2xl/snug">
          Como Neemias conclamou o povo de Israel,{" "}
          <strong>“Vamos reconstruir!” (Ne 2.18)</strong>, este é o tempo de
          agirmos juntos, confiando que o Deus de toda provisão é aquele que
          guiará cada etapa deste projeto.
        </p>

        <div className="mt-12 flex animate-bounce flex-col gap-4">
          <span className="md:text-3xl">Faça sua contribuição!!</span>
          <button className="bg-background rounded-3xl p-4">
            <Link
              href="https://docs.google.com/document/d/1WRLP9wkPhm_0N2RLtlohBbne-6QtQcmHxfuTag60yxA/edit?tab=t.0"
              target="_blank"
            >
              Clique aqui
            </Link>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
