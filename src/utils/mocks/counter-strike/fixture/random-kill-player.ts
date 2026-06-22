import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { COUNTER_STRIKE_CONSTS } from "@/consts/counter-strike-consts";
import { faker } from "@/libs/faker";
import type { ScoreboardFrame } from "@/mocks/counter-strike/ws/fixtures";
import { randomDelayTime } from "@/utils/delay";

export function randomKillPlayer(scoreboard: Scoreboard): ScoreboardFrame[] {
  const update: ScoreboardFrame[] = [];

  update.push({
    delay: randomDelayTime(COUNTER_STRIKE_CONSTS.WARM_UP_TIME + COUNTER_STRIKE_CONSTS.FREEZE_TIME, COUNTER_STRIKE_CONSTS.WARM_UP_TIME + COUNTER_STRIKE_CONSTS.ROUND_DURATION),
    action: async () => {
      const killer = scoreboard.CT[faker.number.int({ min: 0, max: 4 })];
      killer.score += 1;
      killer.damagePrRound += 100;
      killer.headshots += 1;
      killer.advancedStats.entryKills += 1;
      killer.advancedStats.kast += 1;
      killer.money += 300;

      const victim = faker.helpers.arrayElement(scoreboard.TERRORIST.filter((p) => p.alive));
      victim.alive = false;
      victim.hp = 0;
      victim.deaths += 1;

      const log = [
        {
          Kill: {
            killerNick: killer.nick,
            killerName: killer.name,
            killerSide: "CT",
            victimNick: victim.nick,
            victimName: victim.name,
            victimSide: "T",
            weapon: "usp_silencer",
            headShot: true,
            eventId: faker.number.int(),
            victimX: faker.number.int({ min: 0, max: 100 }),
            victimY: faker.number.int({ min: 0, max: 100 }),
            killerX: faker.number.int({ min: 0, max: 100 }),
            killerY: faker.number.int({ min: 0, max: 100 }),
            killerId: faker.number.int(),
            victimId: faker.number.int(),
            penetrated: faker.datatype.boolean(),
            throughSmoke: faker.datatype.boolean(),
            noScope: false,
            killerBlind: faker.datatype.boolean(),
          },
        },
      ];

      return [scoreboard, { log }];
    },
  });

  return update;
}
