import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { COUNTER_STRIKE_CONSTS } from "@/consts/counter-strike-consts";
import type { ScoreboardFrame } from "@/mocks/counter-strike/ws/fixtures";
import { resetScoreboard } from "../reset-scoreboard";
import { resetScoreboardPlayerCT, resetScoreboardPlayerT } from "../scoreboard-reset-player";
import { randomPlayerSetup } from "./random-player-setup";

export function warmUpRound(scoreboard: Scoreboard): ScoreboardFrame[] {
  return [
    {
      delay: 0,
      action: async () => {
        resetScoreboard(scoreboard);
        scoreboard.live = false;
        return [scoreboard];
      },
    },
  ];
}
