export interface CsMatch {
  id: string;
  title: string;
  matchUrl: string;
  eventName: string;
  teams: CsMatchTeam[];
}

export interface CsMatchTeam {
  name: string;
  logo: string;
}

export interface CsMatchesResponse {
  matches: CsMatch[];
}
