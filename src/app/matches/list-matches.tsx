"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type MatchItem = {
  id: string;
  title: string;
  matchUrl: string;
  eventName: string;
  teams: Array<{
    name: string;
    logo: string;
  }>;
};

type MatchesResponse = {
  matches: MatchItem[];
};

export function ListMatches() {
  const [matches, setMatches] = useState<MatchItem[]>([]);

  useEffect(() => {
    let active = true;

    fetch("https://www.hltv.org/matches")
      .then((response) => response.json() as Promise<MatchesResponse>)
      .then((data) => {
        if (active) {
          setMatches(data.matches);
        }
      })
      .catch(() => {
        if (active) {
          setMatches([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return matches.map((match) => (
    <Link key={match.id} className="flex flex-col gap-6 w-full bg-zinc-800 py-6 rounded-lg hover:bg-zinc-700" href={`/live-match/${match.id}`}>
      <div className="flex flex-col gap-2 w-full text-xs uppercase items-center justify-center text-zinc-400">{match.eventName}</div>
      <div className="flex gap-10 w-full">
        {match.teams.map((team, index) => (
          <div key={team.name} className={`flex gap-2 w-full text-2xl uppercase ${index === 0 ? "flex-row-reverse" : "flex-row"}`}>
            <img src={team.logo} alt={team.name} className="max-w-10 w-10 h-10" />
            {team.name}
          </div>
        ))}
      </div>
      <div className="text-center text-sm text-zinc-400">{match.title}</div>
    </Link>
  ));
}
