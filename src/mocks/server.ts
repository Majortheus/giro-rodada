import { setupServer } from "msw/node";
import { counterStrikeHandlers } from "./counter-strike";

export const server = setupServer(...counterStrikeHandlers);
