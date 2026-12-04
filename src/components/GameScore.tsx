
interface Props {
  score: number;
  bestScore: number;
};

export function GameScore({
  score,
  bestScore,
}: Props) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-3">
      {[
        { label: "SCORE", value: score },
        { label: "BEST", value: bestScore },
      ].map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center gap-1 rounded-[14px] bg-[#f0f0e9] p-3"
        >
          <span className="text-[10px] font-bold tracking-[1.5px] text-[#898e82]">
            {item.label}
          </span>

          <strong className="text-[23px] font-bold text-[#454d41]">
            {item.value.toLocaleString()}
          </strong>
        </div>
      ))}
    </div>
  );
}
