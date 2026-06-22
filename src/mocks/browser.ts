import { setupWorker } from "msw/browser";
import { counterStrikeHandlers } from "./counter-strike";

export const worker = setupWorker(...counterStrikeHandlers);
