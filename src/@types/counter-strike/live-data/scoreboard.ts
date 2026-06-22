export type Scoreboard = {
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
  ctTeamFacts: [];
  tTeamFacts: [];
  matchFacts: [];
};

export type ScoreboardDiff = {
  previous: Scoreboard;
  next: Scoreboard;
  roundChanged: boolean;
  freezeChanged: boolean;
  bombPlantedChanged: boolean;
  scoreDelta: {
    ct: number;
    t: number;
  };
  playerChanges: PlayerScoreboardDiff[];
  hotStreakTeam?: "CT" | "TERRORIST";
  hotStreak?: number;
};

export type PlayersScoreboard = {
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
  primaryWeapon?: string;
  advancedStats: AdvancedStats;
  facts: [];
};

export type AdvancedStats = {
  kast: number;
  entryKills: number;
  entryDeaths: number;
  multiKillRounds: number;
  oneOnXWins: number;
  flashAssists: number;
  trades: number;
};

export type PlayerScoreboardDiff = {
  team: "CT" | "TERRORIST";
  steamId: string;
  changedFields: Array<keyof PlayersScoreboard>;
};

export type CtMatchHistoryScoreboard = {
  firstHalf: MatchHistory[];
  secondHalf: MatchHistory[];
};

export type TerroristMatchHistoryScoreboard = {
  firstHalf: MatchHistory[];
  secondHalf: MatchHistory[];
};

export type MatchHistory = {
  type: "lost" | "Terrorists_Win" | "CTs_Win" | "Target_Bombed" | "Bomb_Defused" | "Target_Saved";
  roundOrdinal: number;
  survivingPlayers: number;
};
