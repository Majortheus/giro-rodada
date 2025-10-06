import { randomUUID } from "node:crypto";
import { LiveDataProvider } from "@/hook/live-data-context";
import { Scoreboard } from "./scoreboard";

type LiveMatchPageProps = {
  params: Promise<{ "match-id": string }>;
};

export default async function LiveMatchPage({ params }: LiveMatchPageProps) {
  const { "match-id": matchId } = await params;
  const request = await fetch(`https://www.hltv.org/matches/${matchId}/${randomUUID()}`);
  const matcheHtml = await request.text();

  return (
    <LiveDataProvider matchId={matchId}>
      <Scoreboard matcheHtml={matcheHtml} />
    </LiveDataProvider>
  );
}
