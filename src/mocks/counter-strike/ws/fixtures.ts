import type { MatchLog } from "@/@types/counter-strike/live-data/log";
import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { delay } from "@/utils/delay";
import { finishRound } from "@/utils/mocks/counter-strike/fixture/finish-round";
import { generatePings } from "@/utils/mocks/counter-strike/fixture/generate-ping";
import { randomKillPlayer } from "@/utils/mocks/counter-strike/fixture/random-kill-player";
import { randomPlayerSetup } from "@/utils/mocks/counter-strike/fixture/random-player-setup";
import { startRound } from "@/utils/mocks/counter-strike/fixture/start-round";
import { warmUpRound } from "@/utils/mocks/counter-strike/fixture/warm-up";
import { resetScoreboardPlayerCT, resetScoreboardPlayerT } from "@/utils/mocks/counter-strike/scoreboard-reset-player";
import { SCOREBOARD_MOCK } from "../../../../public/mock/furia-vs-falcons-scoreboard";

export const firstLog: MatchLog = {
  log: [
    {
      MatchStarted: {
        map: "de_mirage",
      },
    },
  ],
};

export type ScoreboardFrame = {
  delay: number | (() => number);
  action: () => Promise<[Scoreboard, MatchLog?]>;
};

export const scoreboardFrames: ScoreboardFrame[] = [
  ...warmUpRound(SCOREBOARD_MOCK),
  ...startRound(SCOREBOARD_MOCK),
  ...randomKillPlayer(SCOREBOARD_MOCK),
  ...randomKillPlayer(SCOREBOARD_MOCK),
  ...randomKillPlayer(SCOREBOARD_MOCK),
  ...randomKillPlayer(SCOREBOARD_MOCK),
  ...randomKillPlayer(SCOREBOARD_MOCK),
  ...finishRound(SCOREBOARD_MOCK),
];
