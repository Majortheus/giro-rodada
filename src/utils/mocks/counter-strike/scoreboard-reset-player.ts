import type { PlayersScoreboard } from "@/@types/counter-strike/live-data/scoreboard";

export function resetScoreboardPlayerCT(player: PlayersScoreboard) {
  resetScoreboardPlayer(player);
  player.primaryWeapon = "usp_silencer";
}

export function resetScoreboardPlayerT(player: PlayersScoreboard) {
  resetScoreboardPlayer(player);
  player.primaryWeapon = "glock";
}

function resetScoreboardPlayer(player: PlayersScoreboard) {
  player.alive = true;
  player.hp = 100;
  player.money = 800;
  player.score = 0;
  player.deaths = 0;
  player.assists = 0;
  player.damagePrRound = 0;
  player.hasDefusekit = false;
  player.helmet = false;
  player.kevlar = false;
  player.headshots = 0;
  player.advancedStats = {
    entryDeaths: 0,
    entryKills: 0,
    flashAssists: 0,
    kast: 0,
    multiKillRounds: 0,
    oneOnXWins: 0,
    trades: 0,
  };
  player.facts = [];
}
