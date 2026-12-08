import Link from "next/link"

interface Props {
  title: string
  subtitle: string
  category?: string
}

export function GameHeader({
  title,
  subtitle,
  category = "PUZZLE GAME",
}: Props) {
  return (
    <header className="flex w-full items-center justify-between text-[#858b7e]">
      <div className="flex w-full flex-col">
        <div className="flex w-full justify-between">
          <p className="mb-1 text-xs font-bold">{category}</p>
          <Link href="/" className="">
            Home
          </Link>
        </div>

        <h1 className="text-[52px] leading-none font-extrabold text-[#454d41]">
          {title}
        </h1>

        <p className="mt-2 text-sm">{subtitle}</p>
      </div>
    </header>
  )
}
