import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group inline-flex flex-col">
      <span className="ml-[4px] text-[13px] font-medium uppercase tracking-[0.45em] text-[#C56A82]">
        MUJER
      </span>

      <span className="-mt-1 text-[34px] sm:text-[44px] font-bold leading-none tracking-[-0.03em] text-[#1F1F1F] transition-all duration-300 group-hover:text-[#C56A82]">
        Renovada
      </span>

      <div className="mt-2 h-[3px] w-20 sm:w-28 rounded-full bg-[#C56A82]" />
    </Link>
  );
}
