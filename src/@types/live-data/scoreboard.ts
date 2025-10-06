export interface Scoreboard {
  TERRORIST: PlayersScoreboard[];
  CT: PlayersScoreboard[];
  ctMatchHistory: CtMatchHistoryScoreboard;
  terroristMatchHistory: TerroristMatchHistoryScoreboard;
  bombPlanted: boolean;
  mapName: string;
  terroristTeamName: string;
  ctTeamName: string;
  currentRound: number;
  counterTerroristScore: number;
  terroristScore: number;
  ctTeamId: number;
  tTeamId: number;
  frozen: boolean;
  live: boolean;
  ctTeamScore: number;
  tTeamScore: number;
  startingCt: number;
  startingT: number;
  regulationHalfLength: number;
  overtimeHalfLength: number;
}

export interface PlayersScoreboard {
  steamId: string;
  dbId: number;
  name: string;
  score: number;
  deaths: number;
  assists: number;
  alive: boolean;
  money: number;
  damagePrRound: number;
  hp: number;
  kevlar: boolean;
  helmet: boolean;
  nick: string;
  hasDefusekit: boolean;
  headshots: number;
  primaryWeapon: string;
}

export interface CtMatchHistoryScoreboard {
  firstHalf: MatchHistory[];
  secondHalf: MatchHistory[];
}

export interface TerroristMatchHistoryScoreboard {
  firstHalf: MatchHistory[];
  secondHalf: MatchHistory[];
}

export type MatchHistory = {
  type: "lost" | "Terrorists_Win" | "CTs_Win" | "Target_Bombed" | "Bomb_Defused" | "Target_Saved";
  roundOrdinal: number;
  survivingPlayers: number;
};
