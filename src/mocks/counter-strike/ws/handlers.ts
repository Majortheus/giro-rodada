import { toSocketIo } from "@mswjs/socket.io-binding";
import { ws } from "msw";

import { type ScoreboardFrame, scoreboardFrames } from "./fixtures";

const scoreboardSocket = ws.link("wss://scorebot-lb.hltv.org/");

export const counterStrikeWsHandlers = [
  scoreboardSocket.addEventListener("connection", (connection) => {
    const io = toSocketIo(connection);

    io.client.on("readyForMatch", () => {
      const emitFrame = async (frame: ScoreboardFrame) => {
        const [scoreboard, log] = await frame.action();
        io.client.emit("scoreboard", scoreboard);

        if (log) {
          io.client.emit("log", JSON.stringify(log));
        }
      };

      for (const frame of scoreboardFrames) {
        setTimeout(() => emitFrame(frame), typeof frame.delay === "function" ? frame.delay() : frame.delay);
      }
    });
  }),
];
