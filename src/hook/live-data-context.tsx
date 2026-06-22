"use client";
import { Icon } from "@iconify/react";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import io from "socket.io-client";
import type { MatchLog } from "@/@types/counter-strike/live-data/log";
import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";

type LiveDataContextType = {
  scoreboard: Scoreboard | undefined;
  matchLog: MatchLog | undefined;
};

const LiveDataContext = createContext({} as LiveDataContextType);

const LiveDataProvider = ({ children, matchId }: { children: React.ReactNode; matchId: string }) => {
  const [scoreboard, setScoreboard] = useState<Scoreboard | undefined>();
  const [matchLog, setMatchLog] = useState<MatchLog | undefined>();

  useEffect(() => {
    const socket = io("https://scorebot-lb.hltv.org", {
      transports: ["websocket", "polling"],
      pingTimeout: 1000 * 60, // 1 minute
    });

    socket.on("connect", () => {
      socket.emit("readyForMatch", JSON.stringify({ token: "", listId: matchId }));
    });

    socket.on("scoreboard", (data: Scoreboard) => {
      setScoreboard(data);
    });

    socket.on("log", (data: string) => {
      const matchLog: MatchLog = JSON.parse(data);
      setMatchLog(matchLog);

      const firstItem = matchLog.log.at(0);

      if (firstItem?.Kill) {
        toast.custom((t) => (
          <div
            className={`${t.visible ? "opacity-100" : "opacity-0"} transition-opacity duration-300 flex flex-row gap-4 h-9 font-bold uppercase bg-zinc-800 border border-zinc-900 px-6 rounded-lg items-center justify-center`}
            style={{ maxWidth: "300px" }}
            key={t.id}
          >
            <div className={`${firstItem.Kill?.victimSide === "TERRORIST" ? "text-blue-400" : "text-orange-400"} text-sm`}>{firstItem.Kill?.killerName}</div>
            <Icon icon={`cs:${firstItem.Kill?.weapon}`} width={42} height={42} />
            <div className={`${firstItem.Kill?.victimSide === "TERRORIST" ? "text-orange-400" : "text-blue-400"} text-sm`}>{firstItem.Kill?.victimName}</div>
          </div>
        ));
      }
    });

    return () => {
      socket.close();
    };
  }, [matchId]);

  return (
    <LiveDataContext.Provider
      value={{
        scoreboard,
        matchLog,
      }}
    >
      {children}
    </LiveDataContext.Provider>
  );
};

const useLiveData = () => {
  const context = useContext(LiveDataContext);
  if (context === undefined) {
    throw new Error("useLiveData must be used within a LiveDataProvider");
  }
  return context;
};

export { LiveDataProvider, useLiveData };
