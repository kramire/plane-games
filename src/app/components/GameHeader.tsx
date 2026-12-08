
import Link from "next/link";

interface Props {
  title: string;
  subtitle: string;
  category?: string;
};

export function GameHeader({
  title,
  subtitle,
  category = "PUZZLE GAME",
}: Props) {
  return (
    <header className="flex items-center justify-between w-full text-[#858b7e]">
      <div className="flex flex-col w-full">
        <div className="flex justify-between w-full">
          <p className="mb-1 text-xs font-bold">
            {category}
          </p>
          <Link href="/" className="">Home</Link>
        </div>

        <h1 className="text-[52px] font-extrabold leading-none text-[#454d41]">
          {title}
        </h1>

        <p className="mt-2 text-sm">
          {subtitle}
        </p>
      </div>
    </header>
  );
}
