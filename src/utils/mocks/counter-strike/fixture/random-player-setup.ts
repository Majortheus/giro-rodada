import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { COUNTER_STRIKE_CONSTS } from "@/consts/counter-strike-consts";
import type { ScoreboardFrame } from "@/mocks/counter-strike/ws/fixtures";
import { randomDelayTime } from "@/utils/delay";

export function randomPlayerSetup(scoreboard: Scoreboard) {
  const updates: ScoreboardFrame[] = [];

  for (let i = 0; i < 5; i++) {
    updates.push({
      delay: randomDelayTime(COUNTER_STRIKE_CONSTS.WARM_UP_TIME, COUNTER_STRIKE_CONSTS.WARM_UP_TIME + COUNTER_STRIKE_CONSTS.FREEZE_TIME - 1000),
      action: async () => {
        scoreboard.CT[i].kevlar = true;
        scoreboard.CT[i].money = 0;
        return [scoreboard];
      },
    });
  }

  for (let i = 0; i < 5; i++) {
    updates.push({
      delay: randomDelayTime(COUNTER_STRIKE_CONSTS.WARM_UP_TIME, COUNTER_STRIKE_CONSTS.WARM_UP_TIME + COUNTER_STRIKE_CONSTS.FREEZE_TIME - 1000),
      action: async () => {
        scoreboard.TERRORIST[i].kevlar = true;
        scoreboard.TERRORIST[i].money = 0;
        return [scoreboard];
      },
    });
  }

  return updates;
}
