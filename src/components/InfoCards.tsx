import Link from "next/link";
import { CiLogout } from "react-icons/ci";
import { FaLocationArrow } from "react-icons/fa";

type InfoCardProps = {
  title: string;
  description: string;
  href: string;
  color: string;
};

export const InfoCard = ({
  color,
  description,
  href,
  title,
}: InfoCardProps) => {
  return (
    <div
      className={`${color} z-49 mb-4 flex max-h-80 w-60 flex-shrink-0 flex-col items-center justify-between gap-4 overflow-auto rounded-md px-8 py-4`}
    >
      <h3 className="text-center font-mono text-2xl">{title}</h3>
      <p className="text-sm">{description}</p>
      <button className="hover:text-primary animate-bounce transition duration-300">
        <Link href={href} target="_blank">
          {/* <FaLocationArrow /> */}
          <CiLogout />
        </Link>
      </button>
    </div>
  );
};
