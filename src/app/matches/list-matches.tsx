"use client";

import Link from "next/link";
import { htmlParser } from "@/components/parser";

type ListMatchesProps = {
  matchesHtml: string;
};

export function ListMatches({ matchesHtml }: ListMatchesProps) {
  const virtualDom = htmlParser(matchesHtml);
  const matches = Array.from(virtualDom.querySelectorAll("div.live-match-container"));

  return (
    <div className="flex flex-col items-center justify-center gap-10">
      <h1 className="text-3xl">Partidas Ao vivo </h1>
      {matches.map((match) => {
        const matchId = match.getAttribute("data-match-id");
        const teams = Array.from(match.querySelectorAll("a.match-teams > div.match-team"));
        const matchEvent = match.querySelector("div.match-event");
        const matchEventName = matchEvent?.querySelector("div.text-ellipsis")?.textContent;

        return (
          <Link
            key={matchId}
            className="flex flex-col gap-6 w-full bg-zinc-800 py-6 rounded-lg hover:bg-zinc-700"
            href="/live-match/[matchId]"
            as={`/live-match/${matchId}`}
          >
            <div className="flex flex-col gap-2 w-full text-xs uppercase items-center justify-center text-zinc-400">{matchEventName}</div>
            <div className="flex gap-10 w-full">
              {teams.map((team, index) => {
                const teamName = team.querySelector("div.match-teamname")?.textContent;
                const teamLogoSrc = (team.querySelector("img.match-team-logo") as HTMLImageElement | null)?.src;
                const teamLogoNightSrc = (team.querySelector("img.match-team-logo.night-only") as HTMLImageElement | null)?.src;
                return (
                  <div key={teamName} className={`flex gap-2 w-full text-2xl uppercase ${index === 0 ? "flex-row-reverse" : "flex-row"}`}>
                    <img
                      src={
                        teamLogoNightSrc
                          ? teamLogoNightSrc.replace("http://localhost:3000", "https://hltv.org")
                          : teamLogoSrc?.replace("http://localhost:3000", "https://hltv.org")
                      }
                      alt={teamName}
                      className="max-w-10"
                    />
                    {teamName}
                  </div>
                );
              })}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
