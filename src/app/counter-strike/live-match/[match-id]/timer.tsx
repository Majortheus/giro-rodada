import { useEffect, useRef, useState } from "react";
import type { Scoreboard } from "@/@types/counter-strike/live-data/scoreboard";
import { COUNTER_STRIKE_CONSTS } from "@/consts/counter-strike-consts";

export function useTimers(scoreboard: Scoreboard | undefined) {
  const [currentRound, setCurrentRound] = useState(scoreboard?.currentRound ?? 1);

  const [freezeTimer, setFreezeTimer] = useState(COUNTER_STRIKE_CONSTS.FREEZE_TIME / 1000);
  const freezeTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [roundTimer, setRoundTimer] = useState(COUNTER_STRIKE_CONSTS.ROUND_DURATION / 1000);
  const roundTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [bombPlantedTimer, setBombPlantedTimer] = useState(0);
  const bombPlantedTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (scoreboard?.currentRound !== currentRound) {
      setFreezeTimer(COUNTER_STRIKE_CONSTS.FREEZE_TIME / 1000);
      setRoundTimer(COUNTER_STRIKE_CONSTS.ROUND_DURATION / 1000);
      setBombPlantedTimer(0);

      if (freezeTimerRef.current) {
        clearInterval(freezeTimerRef.current);
        freezeTimerRef.current = null;
      }
      if (roundTimerRef.current) {
        clearInterval(roundTimerRef.current);
        roundTimerRef.current = null;
      }
      if (bombPlantedTimerRef.current) {
        clearInterval(bombPlantedTimerRef.current);
        bombPlantedTimerRef.current = null;
      }

      setCurrentRound(scoreboard?.currentRound ?? 1);
    }
  }, [scoreboard, currentRound]);

  useEffect(() => {
    if (freezeTimerRef.current) return;

    if (scoreboard?.live && scoreboard?.frozen) {
      freezeTimerRef.current = setInterval(() => {
        setFreezeTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : prevTimer));
      }, 1000);
    }
  }, [scoreboard]);

  useEffect(() => {
    if (roundTimerRef.current) return;

    if (scoreboard?.live && !scoreboard?.frozen && roundTimer > 0) {
      roundTimerRef.current = setInterval(() => {
        setRoundTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : prevTimer));
      }, 1000);
    }
  }, [scoreboard, roundTimer]);

  useEffect(() => {
    if (bombPlantedTimerRef.current) return;

    if (scoreboard?.live && !scoreboard?.frozen && bombPlantedTimer > 0) {
      bombPlantedTimerRef.current = setInterval(() => {
        setBombPlantedTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : prevTimer));
      }, 1000);
    }
  }, [scoreboard, bombPlantedTimer]);

  useEffect(() => {
    if (scoreboard?.bombPlanted && bombPlantedTimer === 0) {
      setBombPlantedTimer(COUNTER_STRIKE_CONSTS.BOMB_TIMER / 1000);
    } else if (!scoreboard?.bombPlanted) {
      setBombPlantedTimer(0);
    }
  }, [scoreboard, bombPlantedTimer]);

  return [freezeTimer, roundTimer, bombPlantedTimer];
}
