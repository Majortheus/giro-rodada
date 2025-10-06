import { ListMatches } from "./matches/list-matches";

export default async function Home() {
  const request = await fetch("https://www.hltv.org/matches");
  const matchesHtml = await request.text();

  return <ListMatches matchesHtml={matchesHtml} />;
}
