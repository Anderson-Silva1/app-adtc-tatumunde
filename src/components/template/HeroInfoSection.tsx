import Image from "next/image";
import { InfoCard } from "../InfoCards";

const HeroInfoSection = () => {
  return (
    <section className="relative mt-16 min-h-screen">
      <Image
        src="/images/fundo2.jpg"
        fill
        className="object-cover"
        alt="Fundo"
      />

      <div className="absolute inset-0 flex h-full flex-col items-center justify-center p-4 text-center">
        <div className="rounded-2xl bg-black/40 p-4">
          <h2 className="rounded-2xl text-3xl font-bold md:text-7xl">
            Amar, Acolher e Servir
          </h2>
          <p className="pt-4 text-xl italic md:text-3xl">
            {" "}
            {/* Corrigido de text-x para text-xl */}
            Um lugar de Restauração, Misericórdia e Ensino.
          </p>
        </div>
      </div>

      {/* Contêiner dos InfoCards separado para melhor controle */}
      <div className="absolute right-0 -bottom-32 left-0 flex w-full justify-center">
        <div className="flex w-full max-w-7xl gap-4 overflow-x-auto px-4 pb-4 md:px-8">
          <InfoCard
            color="bg-background"
            title="Rádio TC"
            description="Clique aqui e seja edificado com a programação da Rádio Templo Central 24h por dia."
            href="https://www.adtemplocentral.com/radio"
          />
          <InfoCard
            color="bg-secondary"
            title="TC Educação"
            description="Plataforma Virtual de Educação da Igreja Assembleia de Deus Templo Central em Fortaleza/CE."
            href="https://eadtc.eadplataforma.app/"
          />
          <InfoCard
            color="bg-col3"
            title="Contribua"
            description="Seu compromisso é o que mantém nossa Igreja. Contribua com alegria."
            href="contribua"
          />
          <InfoCard
            color="bg-col4"
            title="Culto ao Vivo na SEDE"
            description="Assista aqui nossos Cultos ao Vivo e gravados, diretamente do Templo Sede."
            href="https://www.youtube.com/@ADTemploCentral"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroInfoSection;
