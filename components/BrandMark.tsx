import Image from "next/image";

/** Identidade visual oficial Ducks; a arte é a marca enviada pela academia. */
export default function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5" aria-label="Ducks Brazilian Jiu-Jitsu">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-orange-500/50 bg-[#3B3B3B] shadow-[0_0_16px_rgba(255,107,0,0.09)]">
        <Image src="/ducks-logo.webp" alt="Logo Ducks Brazilian Jiu-Jitsu" width={44} height={44} priority className="h-full w-full object-cover" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="text-[13px] font-black tracking-[0.11em] text-white">DUCKS</span>
          <span className="text-[9px] font-bold tracking-[0.15em] text-[#FF6B00]">BRAZILIAN JIU-JITSU</span>
        </span>
      )}
    </div>
  );
}
