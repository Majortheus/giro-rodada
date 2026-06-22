import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { COUNTER_STRIKE_CONSTS } from "@/consts/counter-strike-consts";
import type { ScoreboardFrame } from "@/mocks/counter-strike/ws/fixtures";

export function finishRound(scoreboard: Scoreboard): ScoreboardFrame[] {
  return [
    {
      delay: () => {
        return COUNTER_STRIKE_CONSTS.WARM_UP_TIME + COUNTER_STRIKE_CONSTS.ROUND_DURATION + COUNTER_STRIKE_CONSTS.AFTER_ROUND_TIME;
      },
      action: async () => {
        console.log("round finished");
        scoreboard.currentRound += 1;
        scoreboard.frozen = true;
        scoreboard.ctTeamScore += 1;
        scoreboard.ctMatchHistory.firstHalf.push({
          roundOrdinal: scoreboard.currentRound - 1,
          type: "CTs_Win",
          survivingPlayers: scoreboard.CT.filter((p) => p.alive).map((p) => p.name).length,
        });
        scoreboard.terroristMatchHistory.firstHalf.push({
          roundOrdinal: scoreboard.currentRound - 1,
          type: "lost",
          survivingPlayers: scoreboard.TERRORIST.filter((p) => p.alive).map((p) => p.name).length,
        });
        return [scoreboard];
      },
    },
  ];
}
