import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Jogos</p>
          <h1 className="text-4xl font-semibold text-zinc-50">Acompanhe o que está ao vivo</h1>
        </div>
        <div className="text-sm text-zinc-400 text-right max-w-xs">Veja e acompanhe seus times e campeonatos favoritos em tempo real.</div>
      </div>

      <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/counter-strike" className="rounded-2xl border border-zinc-700 bg-zinc-800 px-6 py-8 text-2xl font-semibold text-zinc-50 transition hover:border-zinc-500 hover:bg-zinc-700">
          Counter-Strike
        </Link>
      </div>
    </div>
  );
}
