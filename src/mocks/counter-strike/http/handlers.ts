import { http } from "msw";
import { matchesFixture } from "./fixtures";

export const counterStrikeHttpHandlers = [
  http.get("https://www.hltv.org/matches", () => Response.json(matchesFixture)),
];
