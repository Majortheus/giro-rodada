import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import type { ScoreboardFrame } from "@/mocks/counter-strike/ws/fixtures";

export function generatePings(scoreboard: Scoreboard, seconds: number) {
  const update: ScoreboardFrame[] = [];

  for (let i = 0; i < seconds / 10; i++) {
    update.push({
      delay: i * 10000,
      action: async () => {
        console.log("ping", i);
        return [scoreboard];
      },
    });
  }

  return update;
}
