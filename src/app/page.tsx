import { ListMatches } from "./matches/list-matches";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-10">
      <h1 className="text-3xl">Partidas Ao vivo </h1>
      <ListMatches />
    </div>
  );
}
