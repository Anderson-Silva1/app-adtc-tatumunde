"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import { Nav } from "../Nav";
import { NavItem } from "../NavIcon";
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleIsOpen = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {}, [isOpen]);

  // Menu hamburguer

  const menuHamburguer = (
    <div className="bg-secondary height-menuHamburguer scrollbar-none fixed top-0 z-59 min-h-screen min-w-screen overflow-y-scroll">
      <header className="flex h-28 w-full items-center justify-end pr-8">
        <button onClick={handleIsOpen}>
          <MdClose className="md:hidden" size={32} />
        </button>
      </header>
      <main className="">
        <nav className="flex flex-1 items-center justify-center">
          <ul className="flex flex-col items-center gap-8 py-8">
            <NavItem href="/" onClick={handleIsOpen}>
              Início
            </NavItem>
            <NavItem href="em-que-cremos">Em que cremos?</NavItem>
            <NavItem href="sobre-nos">Sobre nós</NavItem>
            {/* <NavItem>Ministérios</NavItem> */}
            <NavItem href="https://www.adtemplocentral.com/radio">
              Rádio TC
            </NavItem>
            {/* <NavItem>Contatos</NavItem> */}
          </ul>
        </nav>
      </main>
    </div>
  );

  return (
    <>
      <header
        className={`border-b-background fixed top-0 z-50 h-28 w-full border-b-4 bg-white/50 text-black backdrop-blur-md`}
      >
        <section className="m-auto flex h-full max-w-7xl justify-between">
          <div className="flex flex-1 items-center">
            <Link href="/">
              <div className="">
                <Image
                  src="/logos/bg-removed/logo-text-horizontal-removebg.png"
                  alt="logo-text-horizontal.png"
                  width={210}
                  height={80}
                  className="min-w-52"
                />
              </div>
            </Link>
          </div>

          <Nav />

          <div className="flex items-center justify-end pr-8">
            <button onClick={handleIsOpen}>
              {isOpen === true ? (
                <MdClose className="md:hidden" size={32} />
              ) : (
                <GiHamburgerMenu className="md:hidden" size={32} />
              )}
            </button>
          </div>
        </section>

        {/* MENU HAMBURGUER */}
      </header>
      {isOpen ? menuHamburguer : null}
    </>
  );
};

export default Header;
