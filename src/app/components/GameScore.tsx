interface Props {
  score: number
  bestScore: number
  isReady?: boolean
}

export function GameScore({ score, bestScore, isReady = true }: Props) {
  return (
    <div className="mb-4 grid w-full grid-cols-2 gap-3">
      {[
        { label: "SCORE", value: score },
        { label: "BEST", value: bestScore },
      ].map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center gap-1 rounded-lg bg-[#f0f0e9] p-3"
        >
          <span className="text-[10px] font-bold tracking-[1.5px] text-[#898e82]">
            {item.label}
          </span>

          {isReady ? (
            <strong className="text-base font-bold text-[#454d41]">
              {item.value.toLocaleString()}
            </strong>
          ) : (
            <div className="h-6 animate-pulse" />
          )}
        </div>
      ))}
    </div>
  )
}
