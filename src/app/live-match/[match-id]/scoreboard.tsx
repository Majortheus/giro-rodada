"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { htmlParser } from "@/components/parser";
import { useLiveData } from "@/hook/live-data-context";

type ScoreboardProps = {
  matcheHtml: string;
};

export function Scoreboard({ matcheHtml }: ScoreboardProps) {
  const { scoreboard, matchLog } = useLiveData();

  const [roundTimer, setRoundTimer] = useState(0);
  const [bombPlantedTimer, setBombPlantedTimer] = useState(0);
  const [currentRound, setCurrentRound] = useState(scoreboard?.currentRound);
  const [isLoading, setIsLoading] = useState(scoreboard === undefined);

  const virtualDom = htmlParser(matcheHtml);
  const maps = Array.from(virtualDom?.querySelectorAll("div.mapholder") ?? []);

  useEffect(() => {
    setIsLoading(scoreboard === undefined);
  }, [scoreboard]);

  useEffect(() => {
    if (scoreboard?.currentRound !== currentRound) {
      setRoundTimer(115);
      setBombPlantedTimer(0);
      setCurrentRound(scoreboard?.currentRound);
    }
  }, [scoreboard, currentRound]);

  useEffect(() => {
    if (scoreboard?.live && !scoreboard?.frozen && roundTimer > 0) {
      const interval = setInterval(() => {
        setRoundTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : prevTimer));
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [scoreboard, roundTimer]);

  useEffect(() => {
    if (scoreboard?.bombPlanted && bombPlantedTimer === 0) {
      setBombPlantedTimer(40);
    } else if (!scoreboard?.bombPlanted) {
      setBombPlantedTimer(0);
    }
  }, [scoreboard, bombPlantedTimer]);

  useEffect(() => {
    if (scoreboard?.live && !scoreboard?.frozen && bombPlantedTimer > 0) {
      const interval = setInterval(() => {
        setBombPlantedTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : prevTimer));
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [scoreboard, bombPlantedTimer]);

  // console.log({ scoreboard, matchLog });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8 pt-10 relative">
      <div className="flex gap-4 w-full absolute left-0 top-[55px]">
        <Link href={`/`} className="flex flex-row gap-2 items-center text-2xl p-2 pr-6 rounded-lg hover:bg-zinc-800 transition">
          <Icon icon="material-symbols:chevron-left-rounded" width={40} height={40} />
          Voltar
        </Link>
      </div>
      <div className="flex flex-row gap-4 ">
        {maps.map((map, index) => {
          const mapName = map.querySelector("div.mapname")?.textContent ?? "";
          const active = scoreboard?.mapName.replace("de_", "").toLocaleLowerCase() === mapName.toLocaleLowerCase();

          const leftTeam = map.querySelector(".results-left");
          const leftTeamLogo = (leftTeam?.querySelector("img.logo") as HTMLImageElement | null)?.src;
          const leftTeamLogoNightSrc = (leftTeam?.querySelector("img.logo.night-only") as HTMLImageElement | null)?.src;
          const leftTeamName = leftTeam?.querySelector("div.results-teamname")?.textContent;
          const leftTeamScore = leftTeam?.querySelector("div.results-team-score")?.textContent;
          const leftTeamWon = leftTeam?.classList.contains("won");
          const leftTeamPick = leftTeam?.classList.contains("pick");
          const leftTeamRealtimeScore = scoreboard?.ctTeamName === leftTeamName ? scoreboard?.ctTeamScore : scoreboard?.tTeamScore;

          const rightTeam = map.querySelector(".results-right");
          const rightTeamLogo = (rightTeam?.querySelector("img.logo") as HTMLImageElement | null)?.src;
          const rightTeamLogoNightSrc = (rightTeam?.querySelector("img.logo.night-only") as HTMLImageElement | null)?.src;
          const rightTeamName = rightTeam?.querySelector("div.results-teamname")?.textContent;
          const rightTeamScore = rightTeam?.querySelector("div.results-team-score")?.textContent;
          const rightTeamWon = rightTeam?.classList.contains("won");
          const rightTeamPick = rightTeam?.classList.contains("pick");
          const rightTeamRealtimeScore = scoreboard?.ctTeamName === rightTeamName ? scoreboard?.ctTeamScore : scoreboard?.tTeamScore;

          return (
            <div
              key={mapName}
              className={`flex flex-col gap-0.5 items-center bg-zinc-800 py-2 px-4 rounded-lg ${active ? "opacity-100 border border-zinc-500" : "opacity-70"}`}
            >
              <div className={`flex gap-0.5 uppercase items-center text-xl font-semibold`}>
                {mapName}
                {active && scoreboard?.live && <Icon icon="fluent:live-24-filled" className="text-red-400 animate-pulse" width={24} height={24} />}
              </div>
              <div className={`flex flex-col gap-0`}>
                <div
                  className={`px-4 text-[8px] h-2.5 bg-zinc-600 py-0.5 flex items-center justify-center rounded ${leftTeamPick ? "self-start" : rightTeamPick ? "self-end" : "opacity-0"}`}
                >
                  PICK
                </div>
                <div className="flex flex-row gap-3 font-bold text-lg">
                  <div className={`flex flex-row gap-2 items-center ${leftTeamWon ? "text-green-400" : rightTeamWon ? "text-red-400" : "text-zinc-400"}`}>
                    <img src={leftTeamLogoNightSrc ?? leftTeamLogo} alt={leftTeamName} className="w-5 h-5" />
                    <div className="">{active ? leftTeamRealtimeScore : leftTeamScore}</div>
                  </div>
                  <div>:</div>
                  <div className={`flex flex-row gap-2 items-center ${rightTeamWon ? "text-green-400" : leftTeamWon ? "text-red-400" : "text-zinc-400"}`}>
                    <div className="">{active ? rightTeamRealtimeScore : rightTeamScore}</div>
                    <img src={rightTeamLogoNightSrc ?? rightTeamLogo} alt={rightTeamName} className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-3 justify-items-stretch text-3xl font-bold uppercase">
        <div className="text-blue-400 py-2 pr-4 pl-12 bg-zinc-800 flex gap-2 items-center justify-center rounded-lg relative">
          <div className="flex flex-col gap-1 absolute left-4">
            {maps.length > 1 &&
              Array.from({ length: Math.ceil(maps.length / 2) }).map((_, index) => {
                const victories = maps.filter(
                  (map) =>
                    map.querySelector(".results-left.won .results-teamname")?.textContent === scoreboard?.ctTeamName ||
                    map.querySelector(".results-right.won .results-teamname")?.textContent === scoreboard?.ctTeamName,
                ).length;

                return <div key={index} className={`w-2 h-2 rounded-full ${victories >= index + 1 ? "bg-blue-400" : "bg-zinc-300"} `} />;
              })}
          </div>
          {scoreboard?.ctTeamName}
        </div>
        <div className="flex flex-col gap-0.5 items-center justify-center">
          <div className="flex gap-4 items-center justify-center">
            <div className="text-blue-400">{scoreboard?.ctTeamScore}</div>
            <span>:</span>
            <div className="text-orange-400">{scoreboard?.terroristScore}</div>
          </div>
          <div className="text-xs">
            <div className="flex gap-2 items-center">
              <div>Round {scoreboard?.currentRound}</div>
              <div>-</div>
              <div className={`flex flex-row gap-0.5 justify-center items-center h-4 ${scoreboard?.bombPlanted ? "text-red-400 animate-pulse" : ""}`}>
                {scoreboard?.bombPlanted ? (
                  <>00:{(bombPlantedTimer % 60).toFixed(0).padStart(2, "0")}</>
                ) : (
                  <>
                    {Math.floor(roundTimer / 60)
                      .toFixed(0)
                      .padStart(2, "0")}
                    :{(roundTimer % 60).toFixed(0).padStart(2, "0")}
                    {scoreboard?.frozen && <Icon icon="material-symbols:pause-rounded" className="text-zinc-400 animate-pulse" width={12} height={12} />}
                  </>
                )}
                {scoreboard?.bombPlanted && <Icon icon="cs:c4" width={12} height={12} className="-mt-0.5" />}
              </div>
            </div>
          </div>
        </div>
        <div className="text-orange-400 py-2 pl-4 pr-12 bg-zinc-800 flex gap-2 items-center justify-center rounded-lg relative">
          <div className="flex flex-col gap-1 absolute right-4">
            {maps.length > 1 &&
              Array.from({ length: Math.ceil(maps.length / 2) }).map((_, index) => {
                const victories = maps.filter(
                  (map) =>
                    map.querySelector(".results-left.won .results-teamname")?.textContent === scoreboard?.terroristTeamName ||
                    map.querySelector(".results-right.won .results-teamname")?.textContent === scoreboard?.terroristTeamName,
                ).length;

                return <div key={index} className={`w-2 h-2 rounded-full ${victories >= index + 1 ? "bg-orange-400" : "bg-zinc-300"} `} />;
              })}
          </div>
          {scoreboard?.terroristTeamName}
        </div>
      </div>
      <div className="flex gap-2 [&>*:nth-child(13)]:border-l-2 [&>*:nth-child(13)]:pl-2 [&>*:nth-child(13)]:border-zinc-500 [&>*:nth-child(25)]:border-l-2 [&>*:nth-child(25)]:pl-2 [&>*:nth-child(25)]:border-zinc-500">
        {Array.from({ length: scoreboard?.currentRound ?? 0 }).map((_, index) => {
          const roundOrdinal = index + 1;
          let round = scoreboard?.ctMatchHistory.firstHalf.find((fh) => fh.roundOrdinal === roundOrdinal);
          if (round?.type === "lost") {
            round = scoreboard?.terroristMatchHistory.firstHalf.find((fh) => fh.roundOrdinal === roundOrdinal);
          }

          if (roundOrdinal > 12) {
            round = scoreboard?.ctMatchHistory.secondHalf.find((fh) => fh.roundOrdinal === roundOrdinal);
            if (round?.type === "lost") {
              round = scoreboard?.terroristMatchHistory.secondHalf.find((fh) => fh.roundOrdinal === roundOrdinal);
            }
          }

          if (round === undefined) {
            if (scoreboard?.currentRound === roundOrdinal) return null;

            return (
              <div key={roundOrdinal} className={"flex gap-2 font-bold text-2xl text-zinc-400"}>
                <Icon icon="material-symbols:question-mark-rounded" />
              </div>
            );
          }

          if (round?.type === "Target_Saved") {
            return (
              <div key={round?.roundOrdinal} className={"flex gap-2 font-bold text-2xl text-blue-400"}>
                <Icon icon="material-symbols:timer-outline-rounded" />
              </div>
            );
          }

          if (round?.type === "Bomb_Defused") {
            return (
              <div key={round?.roundOrdinal} className={"flex gap-2 font-bold text-2xl text-blue-400"}>
                <Icon icon="cs:defuse" />
              </div>
            );
          }

          if (round?.type === "Target_Bombed") {
            return (
              <div key={round?.roundOrdinal} className={"flex gap-2 font-bold text-2xl text-orange-400"}>
                <Icon icon="cs:flashbang" />
              </div>
            );
          }

          return (
            <div key={round?.roundOrdinal} className={`flex gap-2 font-bold text-2xl ${round?.type === "CTs_Win" ? "text-blue-400" : "text-orange-400"}`}>
              <Icon icon="fa-solid:skull" />
            </div>
          );
        })}
      </div>
      <div className="w-full flex flex-col gap-2 bg-zinc-800 px-10 py-8 rounded-lg">
        <table className="w-full">
          <thead>
            <tr className="">
              <th className="py-4 text-lg uppercase text-zinc-400 text-left">Player</th>
              <th className="py-4 text-lg uppercase text-zinc-400 text-left w-16">HP</th>
              <th className="py-4 text-lg uppercase text-zinc-400 text-left" colSpan={3}>
                Inventory
              </th>
              <th className="py-4 text-lg uppercase text-zinc-400 text-center">Kills</th>
              <th className="py-4 text-lg uppercase text-zinc-400 text-center">Deaths</th>
              <th className="py-4 text-lg uppercase text-zinc-400 text-center">Assists</th>
              <th className="py-4 text-lg uppercase text-zinc-400 text-center">ADR</th>
            </tr>
          </thead>
          <tbody>
            {scoreboard?.CT.map((player) => (
              <tr key={player.steamId} className={`${player.alive ? "opacity-100" : "opacity-60"}`}>
                <td className="py-1 text-md uppercase text-blue-400">
                  <div className="flex flex-row gap-2 items-center">
                    {player.alive ? <Icon icon="simple-icons:counterstrike" /> : <Icon icon="fa-solid:skull" />}
                    <div>{player.name}</div>
                  </div>
                </td>
                <td className={`py-1 text-md uppercase ${player.hp > 59 ? "text-green-400" : player.hp > 29 ? "text-yellow-400" : "text-red-400"}`}>
                  {player.hp}
                </td>
                <td className="py-1 text-md uppercase text-blue-400 w-20">$ {player.money}</td>
                <td className="py-1 text-md uppercase text-blue-400 w-14">
                  <div className="flex gap-2 items-center">
                    {player.helmet ? <Icon icon="fluent-emoji-high-contrast:military-helmet" /> : player.kevlar && <Icon icon="game-icons:kevlar-vest" />}
                    {player.hasDefusekit && <Icon icon="cs:defuse" />}
                  </div>
                </td>
                <td className="py-1 text-md uppercase text-blue-400 w-20">
                  <div className="flex gap-2 items-center">
                    {player.primaryWeapon && <Icon icon={`cs:${player.primaryWeapon}`} />}
                    {/* <div className="text-[8px]">{player.primaryWeapon}</div> */}
                  </div>
                </td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.score}</td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.deaths}</td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.assists}</td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.damagePrRound.toFixed(0)}</td>
              </tr>
            ))}
            <tr>
              <td className="pt-4" colSpan={99}></td>
            </tr>
            <tr>
              <td className="border-t border-zinc-600" colSpan={99}></td>
            </tr>
            <tr>
              <td className="pb-4" colSpan={99}></td>
            </tr>
            {scoreboard?.TERRORIST.map((player) => (
              <tr key={player.steamId} className={`${player.alive ? "opacity-100" : "opacity-60"}`}>
                <td className="py-1 text-md uppercase text-orange-400">
                  <div className="flex flex-row gap-2 items-center">
                    {player.alive ? <Icon icon="simple-icons:counterstrike" /> : <Icon icon="fa-solid:skull" />}
                    <div>{player.name}</div>
                  </div>
                </td>
                <td className={`py-1 text-md uppercase ${player.hp > 59 ? "text-green-400" : player.hp > 29 ? "text-yellow-400" : "text-red-400"}`}>
                  {player.hp}
                </td>
                <td className="py-1 text-md uppercase text-orange-400 w-20">$ {player.money}</td>
                <td className="py-1 text-md uppercase text-orange-400 w-14">
                  <div className="flex gap-2 items-center">
                    {player.hasDefusekit && <Icon icon="cs:defuse" />}
                    {player.helmet ? <Icon icon="fluent-emoji-high-contrast:military-helmet" /> : player.kevlar && <Icon icon="game-icons:kevlar-vest" />}
                  </div>
                </td>
                <td className="py-1 text-md uppercase text-orange-400 w-20">
                  <div className="flex gap-2 items-center">
                    {player.primaryWeapon && <Icon icon={`cs:${player.primaryWeapon}`} />}
                    {/* <div className="text-[8px]">{player.primaryWeapon}</div> */}
                  </div>
                </td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.score}</td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.deaths}</td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.assists}</td>
                <td className="py-1 text-md uppercase text-zinc-400 text-center">{player.damagePrRound.toFixed(0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
