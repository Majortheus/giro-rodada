import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { COUNTER_STRIKE_CONSTS } from "@/consts/counter-strike-consts";
import type { ScoreboardFrame } from "@/mocks/counter-strike/ws/fixtures";
import { resetScoreboard } from "../reset-scoreboard";
import { randomPlayerSetup } from "./random-player-setup";

export function startRound(scoreboard: Scoreboard): ScoreboardFrame[] {
  return [
    {
      delay: COUNTER_STRIKE_CONSTS.WARM_UP_TIME,
      action: async () => {
        resetScoreboard(scoreboard);
        scoreboard.live = true;
        scoreboard.frozen = true;
        return [scoreboard];
      },
    },
    ...randomPlayerSetup(scoreboard),
    {
      delay: COUNTER_STRIKE_CONSTS.WARM_UP_TIME + COUNTER_STRIKE_CONSTS.FREEZE_TIME,
      action: async () => {
        scoreboard.frozen = false;
        return [scoreboard];
      },
    },
  ];
}
