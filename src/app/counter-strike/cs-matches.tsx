"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CsMatch, CsMatchesResponse } from "@/@types/counter-strike/matches";
import { initMocks } from "@/mocks/init";

export function CsMatches() {
  const [matches, setMatches] = useState<CsMatch[]>([]);

  useEffect(() => {
    let active = true;
    let cancelled = false;

    void initMocks().then(() => {
      if (cancelled) {
        return;
      }

      fetch("https://www.hltv.org/matches")
        .then((response) => response.json() as Promise<CsMatchesResponse>)
        .then((data) => {
          if (active) setMatches(data.matches);
        })
        .catch(() => {
          if (active) setMatches([]);
        });
    });

    return () => {
      active = false;
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Counter-Strike</p>
          <h1 className="text-4xl font-semibold text-zinc-50">Partidas ao vivo</h1>
        </div>
        <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-100">
          Voltar ao hub
        </Link>
      </div>

      <div className="grid gap-4">
        {matches.map((match) => (
          <Link
            key={match.id}
            className="flex flex-col gap-6 w-full bg-zinc-800 py-6 px-6 rounded-2xl hover:bg-zinc-700"
            href={`/counter-strike/live-match/${match.id}`}
          >
            <div className="flex flex-col gap-2 w-full text-xs uppercase items-center justify-center text-zinc-400">{match.eventName}</div>
            <div className="flex gap-10 w-full">
              {match.teams.map((team, index) => (
                <div key={team.name} className={`flex gap-2 w-full text-2xl uppercase ${index === 0 ? "flex-row-reverse" : "flex-row"}`}>
                  <img src={team.logo} alt={team.name} className="max-w-10 w-10 h-10" />
                  {team.name}
                </div>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
