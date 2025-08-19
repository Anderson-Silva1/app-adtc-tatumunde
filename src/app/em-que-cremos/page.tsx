import { Credo } from "@/components/Credo";
import Image from "next/image";

const CredoPage = () => {
  const credoContent = [
    {
      id: 1,
      title: "Na Bíblia Sagrada",
      description:
        "Cremos na Bíblia Sagrada como única regra infalível de fé e prática para a vida e o caráter cristão.",
    },
    {
      id: 2,
      title: "Na Trindade",
      description:
        "Cremos em um só Deus, eternamente subsistente em três pessoas distintas que, embora distintas, são iguais em poder, glória e majestade: o Pai, o Filho e o Espírito Santo.",
    },
    {
      id: 3,
      title: "Que Jesus Cristo salva",
      description:
        "Cremos na pecaminosidade do homem, que o destituiu da glória de Deus e que somente o arrependimento e a fé na obra expiatória e redentora de Jesus Cristo podem restaurá-lo a Deus.",
    },
    {
      id: 4,
      title: "Na Igreja",
      description:
        "Cremos na Igreja como corpo de Cristo, coluna e firmeza da verdade, assembleia dos fieis remidos de todas as eras e todos os lugares.",
    },
    {
      id: 5,
      title: "No Batismo com o Espírito Santo",
      description:
        "Cremos no batismo no Espírito Santo, que nos é dado por Jesus Cristo, demonstrado pela evidência física do falar em outras línguas, e na atualidade dos dons espirituais distribuídos pelo Espírito Santo à Igreja para sua edificação.",
    },
    {
      id: 6,
      title: "Que Jesus voltará",
      description:
        "Cremos na segunda vinda de Cristo, em duas fases distintas e na eternidade de tristeza e tormento para os infiéis e vida eterna de gozo e felicidade para os fiéis de todos os tempos.",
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
          <h1 className="text-3xl font-bold">Em que Cremos?</h1>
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

export default CredoPage;
