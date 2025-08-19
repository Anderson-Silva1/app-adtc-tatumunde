import { NavItem } from "./NavIcon";

export const Nav = () => {
  return (
    <>
      <nav className="hidden flex-2 items-center justify-center md:flex">
        <ul className="flex flex-1 items-center justify-center gap-6">
          <NavItem href="/">Início</NavItem>
          <NavItem href="/em-que-cremos">Em que cremos?</NavItem>
          <NavItem href="/sobre-nos">Sobre nós</NavItem>
          {/* <NavItem>Ministérios</NavItem> */}
          <NavItem href="https://www.adtemplocentral.com/radio" hrefExterno>
            Rádio TC
          </NavItem>
          {/* <NavItem>Contatos</NavItem> */}
        </ul>
      </nav>
    </>
  );
};
