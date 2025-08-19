import { Credo } from "@/components/Credo";
import Image from "next/image";

const About = () => {
  const credoContent = [
    {
      id: 1,
      title: "Nossa Visão",
      description:
        "Ser uma igreja fiel a proclamação e vivência do Evangelho de Cristo, relevante no contexto social, reconhecida como um lugar de Restauração, Misericórdia e Ensino.",
    },
    {
      id: 2,
      title: "Nossa Missão",
      description: "Fazer discípulos e conduzir-los a AMAR, ACOLHER E SERVIR. ",
    },
    {
      id: 3,
      title: "Nossos Valores",
      description:
        "Comunhão com Deus Lealdade, Integridade, Excelência, Serviço",
    },
  ];

  return (
    <>
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white pt-24 text-black">
        <section className="flex flex-col items-center justify-center">
          <div className="relative h-40 w-24">
            <Image
              src="/logos/bg-removed/logo-removebg.png"
              alt="logo-text-horizontal.png"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-3xl font-bold">Sobre nós</h1>
        </section>

        <section className="h-full w-full items-center justify-center px-16 py-24">
          <div className="flex flex-wrap items-center justify-center">
            {credoContent.map((credo) => {
              return (
                <Credo
                  key={credo.id}
                  title={credo.title}
                  description={credo.description}
                  color={credo.id % 2 === 0 ? "bg-white" : "bg-primary"}
                  colorText={credo.id % 2 === 0 ? "text-black" : "text-white"}
                />
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
