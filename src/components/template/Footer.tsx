import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer>
      <section className="bg-footer flex flex-col items-center justify-center gap-8 pt-16 pb-8">
        <div className="relative flex h-20 w-52 items-center justify-center rounded-2xl">
          <Image
            src="/logos/bg-removed/logo-text-vertical-removebg.png"
            alt="logo-text-horizontal.png"
            fill
            className="object-contain"
          />
        </div>

        <div className="flex flex-col items-center justify-center gap-4 px-4 text-center text-sm/snug">
          <p>
            Endereço da ADTC Tatumundé | Siqueira - Fortaleza, Ceará Email da
            ADTC Tatumundé | Telefone da ADTC Tatumundé
          </p>
          <p>
            Desenvolvido com ❤️ por{" "}
            <Link
              className="inline-block pl-2 text-orange-400"
              href="https://anderson-dev-ofc.vercel.app/"
              target="_blank"
            >
              Anderson Dev
            </Link>
          </p>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
