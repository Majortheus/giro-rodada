import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { resetScoreboardPlayerCT, resetScoreboardPlayerT } from "./scoreboard-reset-player";

export function resetScoreboard(scoreboard: Scoreboard) {
  scoreboard.currentRound = 1;
  scoreboard.counterTerroristScore = 0;
  scoreboard.terroristScore = 0;
  scoreboard.ctTeamScore = 0;
  scoreboard.tTeamScore = 0;
  scoreboard.mapName = "de_mirage";
  scoreboard.ctMatchHistory = {
    firstHalf: [],
    secondHalf: [],
  };
  scoreboard.terroristMatchHistory = {
    firstHalf: [],
    secondHalf: [],
  };

  for (let i = 0; i < 5; i++) {
    resetScoreboardPlayerCT(scoreboard.CT[i]);
    resetScoreboardPlayerT(scoreboard.TERRORIST[i]);
  }
}
