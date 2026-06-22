import { counterStrikeHttpHandlers } from "./http/handlers";
import { counterStrikeWsHandlers } from "./ws/handlers";

export const counterStrikeHandlers = [...counterStrikeHttpHandlers, ...counterStrikeWsHandlers];
