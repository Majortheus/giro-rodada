import { matchesFixture } from "./fixtures";
import { HttpResponse, http } from "msw";

export const handlers = [http.get("https://www.hltv.org/matches", () => HttpResponse.json(matchesFixture))];
