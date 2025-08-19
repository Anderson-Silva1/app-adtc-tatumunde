import Link from "next/link";
import { AnchorHTMLAttributes } from "react";

type NavItemProps = {
  children: React.ReactNode;
  href?: string;
  hrefExterno?: boolean;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export const NavItem = ({
  children,
  href,
  hrefExterno,
  ...rest
}: NavItemProps) => {
  let link = null;

  if (hrefExterno) {
    link = (
      <Link href={href || "/"} target="_blank" {...rest}>
        {children}
      </Link>
    );
  } else {
    link = <Link href={href || "/"}>{children}</Link>;
  }

  return (
    <li className="hover:text-background text-sm font-medium transition duration-400 lg:text-lg">
      {link}
    </li>
  );
};
