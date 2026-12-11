import Link from "next/link";
import { Trophy } from "lucide-react";
import type { PlayerInsight } from "@/server/services/insights.service";
import type { BallonEntry, BallonRace } from "@/lib/stats/ballon-dor";
import { BALLON_PLACES, ballonRank, type BallonRecord, type SeasonHonours } from "@/lib/stats/honours";
import { cn } from "@/lib/utils";
import { PlayerAvatar } from "@/components/pk/kit";
import { fmtRating, POSITION_SHORT, shortName } from "@/components/pk/format";

const ordinal = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"}`;

const DEFENSIVE = ["GK", "CB", "LB", "RB", "CDM"];

function entryLine(e: BallonEntry) {
  return [
    `${e.apps} apps`,
    e.goals || e.assists ? `${e.goals}G ${e.assists}A` : null,
    e.motm ? `${e.motm} MOTM` : null,
    DEFENSIVE.includes(e.position) ? `${e.cleanSheets} clean sheets` : null,
    `avg ${fmtRating(e.avgRating)}`,
  ].filter(Boolean).join(" · ");
}

function RaceRow({ e, rank, p, leader }: { e: BallonEntry; rank: number; p: PlayerInsight; leader: number }) {
  const top = rank === 1;
  return (
    <li className={cn("flex items-center gap-3 px-5 py-3", top && "bg-motm/5")}>
      <span className={cn("w-6 font-mono text-sm", top ? "text-motm" : "text-muted-foreground")}>{rank}</span>
      <PlayerAvatar name={p.player.fullName} imageUrl={p.player.imageUrl} className="h-9 w-9 text-xs" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <Link href={`/players/${e.playerId}`} className={cn("truncate hover:underline", top && "font-semibold")}>{shortName(p.player)}</Link>
          <span className="font-mono text-[0.65rem] text-muted-foreground">{POSITION_SHORT(e.position)}</span>
        </div>
        <div className="truncate text-xs text-muted-foreground">
          {entryLine(e)}
          {e.strengths.length > 0 && <span className="hidden md:inline"> · strong on {e.strengths.join(", ").toLowerCase()}</span>}
        </div>
      </div>
      <div className="text-right">
        <div className="numeral text-2xl" style={top ? { color: "hsl(var(--motm))" } : undefined}>{e.score.toFixed(1)}</div>
        <div className="font-mono text-[0.6rem] text-muted-foreground">{top ? "pts" : `−${(leader - e.score).toFixed(1)}`}</div>
      </div>
    </li>
  );
}

const SHOWN = 10;

/** Ballon d'Or standings: position-fair season points, eligible players first. */
export function BallonDorRace({ race, players, current }: { race: BallonRace; players: PlayerInsight[]; current: boolean }) {
  const byId = new Map(players.map((p) => [p.player.id, p]));
  const eligible = race.entries.filter((e) => e.eligible && byId.has(e.playerId));
  const chasing = race.entries.filter((e) => !e.eligible).slice(0, 5);
  const leader = eligible[0]?.score ?? 0;
  const rankOf = (e: BallonEntry) => ballonRank(race, e.playerId) ?? 0;

  return (
    <div className="panel overflow-hidden border-motm/40">
      <div className="flex flex-col gap-1 border-b p-5 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-motm" />
          <span className="font-display text-xl font-extrabold uppercase tracking-wide">Ballon d&apos;Or</span>
          <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">{current ? "live standings" : "final standings"}</span>
        </div>
        <span className="text-xs text-muted-foreground">
          Every player rated against their own position, then on one scale · needs {race.minApps} of {race.matches} games
        </span>
      </div>
      {eligible.length === 0 ? (
        <p className="p-5 text-sm text-muted-foreground">Nobody has played {race.minApps} games yet this season.</p>
      ) : (
        <>
          <ol className="divide-y">
            {eligible.slice(0, SHOWN).map((e) => <RaceRow key={e.playerId} e={e} rank={rankOf(e)} p={byId.get(e.playerId)!} leader={leader} />)}
          </ol>
          {eligible.length > SHOWN && (
            <details className="group border-t">
              <summary className="eyebrow cursor-pointer list-none py-2 text-center hover:text-foreground">
                <span className="group-open:hidden">Show all {eligible.length} eligible players</span>
                <span className="hidden group-open:inline">Show top {SHOWN} only</span>
              </summary>
              <ol className="divide-y border-t">
                {eligible.slice(SHOWN).map((e) => <RaceRow key={e.playerId} e={e} rank={rankOf(e)} p={byId.get(e.playerId)!} leader={leader} />)}
              </ol>
            </details>
          )}
        </>
      )}
      {chasing.length > 0 && (
        <div className="border-t px-5 py-3 text-xs text-muted-foreground">
          <a href="#chasing" className="eyebrow mr-2 hover:text-foreground">Not enough games yet →</a>
          {chasing.map((e, i) => {
            const p = byId.get(e.playerId);
            return p ? (
              <span key={e.playerId}>
                {i > 0 && " · "}
                <Link href={`/players/${e.playerId}`} className="hover:underline">{shortName(p.player)}</Link> {e.score.toFixed(1)} ({e.apps}/{race.minApps})
              </span>
            ) : null;
          })}
        </div>
      )}
    </div>
  );
}

/** Everyone with live points who hasn't played enough games to be ranked yet. */
export function BallonChasers({ race, players }: { race: BallonRace; players: PlayerInsight[] }) {
  const byId = new Map(players.map((p) => [p.player.id, p]));
  const eligibleScores = race.entries.filter((e) => e.eligible).map((e) => e.score);
  const rows = race.entries.filter((e) => !e.eligible && byId.has(e.playerId)).sort((a, b) => b.score - a.score || b.apps - a.apps);
  const wouldBe = (score: number) => 1 + eligibleScores.filter((s) => s > score).length;

  if (rows.length === 0) return <p className="panel p-5 text-sm text-muted-foreground">Everyone who has played this season is eligible.</p>;

  const table = (list: BallonEntry[], offset: number) => (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto scrollbar-none">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b font-mono text-[0.68rem] uppercase tracking-wider text-muted-foreground">
              <th className="w-10 p-3 text-left font-medium">#</th>
              <th className="p-3 text-left font-medium">Player</th>
              <th className="p-3 text-right font-medium" title="Appearances / games needed">Apps</th>
              <th className="p-3 text-right font-medium" title="Games still needed to qualify">Needs</th>
              <th className="p-3 text-right font-medium">G</th>
              <th className="p-3 text-right font-medium">A</th>
              <th className="p-3 text-right font-medium" title="Man of the Match">★</th>
              <th className="p-3 text-right font-medium" title="Average rating">Avg</th>
              <th className="p-3 text-right font-medium" title="Where these points would rank among eligible players">Would be</th>
              <th className="p-3 text-right font-medium">Pts</th>
            </tr>
          </thead>
          <tbody>
            {list.map((e, i) => {
              const p = byId.get(e.playerId)!;
              const rank = wouldBe(e.score);
              return (
                <tr key={e.playerId} className="border-b last:border-0 hover:bg-elevated/50">
                  <td className="p-3 font-mono text-xs text-muted-foreground">{offset + i + 1}</td>
                  <td className="p-3">
                    <Link href={`/players/${e.playerId}`} className="flex items-center gap-2.5 hover:underline">
                      <PlayerAvatar name={p.player.fullName} imageUrl={p.player.imageUrl} className="h-7 w-7 text-[0.6rem]" />
                      <span className="truncate">{shortName(p.player)}</span>
                      <span className="font-mono text-[0.65rem] text-muted-foreground">{POSITION_SHORT(e.position)}</span>
                    </Link>
                  </td>
                  <td className="p-3 text-right tabular-nums">{e.apps}/{race.minApps}</td>
                  <td className="p-3 text-right font-mono text-xs tabular-nums text-muted-foreground">+{race.minApps - e.apps}</td>
                  <td className="p-3 text-right tabular-nums">{e.goals}</td>
                  <td className="p-3 text-right tabular-nums">{e.assists}</td>
                  <td className="p-3 text-right tabular-nums">{e.motm}</td>
                  <td className="p-3 text-right font-mono text-xs tabular-nums">{fmtRating(e.avgRating)}</td>
                  <td className={cn("p-3 text-right font-mono text-xs tabular-nums", rank <= 3 ? "font-bold text-motm" : rank <= BALLON_PLACES ? "text-foreground" : "text-muted-foreground")}>
                    {ordinal(rank)}
                  </td>
                  <td className="p-3 text-right numeral text-lg">{e.score.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const TOP = 15;
  return (
    <div className="space-y-3">
      {table(rows.slice(0, TOP), 0)}
      {rows.length > TOP && (
        <details className="group">
          <summary className="eyebrow cursor-pointer list-none text-center hover:text-foreground">
            <span className="group-open:hidden">Show all {rows.length} players</span>
            <span className="hidden group-open:inline">Hide the rest</span>
          </summary>
          <div className="mt-3">{table(rows.slice(TOP), TOP)}</div>
        </details>
      )}
      <p className="text-xs text-muted-foreground">
        Points so far this season for players below {race.minApps} games. &ldquo;Would be&rdquo; is where those points would rank right now if they
        qualified. Points shift as they play more, since small samples are discounted.
      </p>
    </div>
  );
}

/** All-time table: wins, then every place from 2nd to 10th. */
export function BallonTable({ rows, players }: { rows: BallonRecord[]; players: PlayerInsight[] }) {
  const byId = new Map(players.map((p) => [p.player.id, p]));
  if (rows.length === 0) {
    return <p className="panel p-5 text-sm text-muted-foreground">No finished seasons yet. The table fills in when the first season ends.</p>;
  }
  const places = Array.from({ length: BALLON_PLACES }, (_, i) => i);
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto scrollbar-none">
        <table className="w-full min-w-[860px] border-collapse text-sm">
          <thead>
            <tr className="border-b font-mono text-[0.68rem] uppercase tracking-wider text-muted-foreground">
              <th className="w-10 p-3 text-left font-medium">#</th>
              <th className="p-3 text-left font-medium">Player</th>
              {places.map((i) => (
                <th key={i} className={cn("p-2 text-right font-medium", i === 0 && "text-motm")} title={`Times finished ${ordinal(i + 1)}`}>
                  {i === 0 ? "Won" : ordinal(i + 1)}
                </th>
              ))}
              <th className="p-3 text-right font-medium" title="Top-three finishes">Podiums</th>
              <th className="p-3 text-right font-medium" title="Top-ten finishes">Top 10</th>
              <th className="p-3 text-right font-medium" title="Position in the season in progress">Live</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => {
              const p = byId.get(r.playerId);
              if (!p) return null;
              return (
                <tr key={r.playerId} className="border-b last:border-0 hover:bg-elevated/50">
                  <td className="p-3 font-mono text-xs text-muted-foreground">{idx + 1}</td>
                  <td className="p-3">
                    <Link href={`/players/${r.playerId}`} className="flex items-center gap-2.5 hover:underline">
                      <PlayerAvatar name={p.player.fullName} imageUrl={p.player.imageUrl} className="h-7 w-7 text-[0.6rem]" />
                      <span className="truncate">{shortName(p.player)}</span>
                      <span className="font-mono text-[0.65rem] text-muted-foreground">{POSITION_SHORT(p.player.position)}</span>
                    </Link>
                  </td>
                  {places.map((i) => (
                    <td key={i} className={cn("p-2 text-right tabular-nums", r.placings[i] ? (i === 0 ? "font-bold text-motm" : "") : "text-muted-foreground/40")}>
                      {r.placings[i] || "·"}
                    </td>
                  ))}
                  <td className="p-3 text-right font-semibold tabular-nums">{r.podiums}</td>
                  <td className="p-3 text-right tabular-nums">{r.top10}</td>
                  <td className="p-3 text-right font-mono text-xs">{r.live?.rank ? `#${r.live.rank}` : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Final top ten of every finished season, newest first. */
export function BallonHistory({ seasons, players }: { seasons: SeasonHonours[]; players: PlayerInsight[] }) {
  const byId = new Map(players.map((p) => [p.player.id, p]));
  const finished = seasons.filter((s) => !s.current && s.ballonDor);
  if (finished.length === 0) {
    return <p className="panel p-5 text-sm text-muted-foreground">Each finished season&apos;s final top ten appears here.</p>;
  }
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {finished.map((s) => {
        const race = s.ballonDor!;
        const top = race.entries.filter((e) => e.eligible).slice(0, BALLON_PLACES);
        return (
          <div key={s.key} className="panel p-5">
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="font-display text-xl font-extrabold uppercase tracking-wide">{s.label}</h3>
              <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">{race.matches} games</span>
            </div>
            <ol className="space-y-1.5">
              {top.map((e) => {
                const p = byId.get(e.playerId);
                const rank = ballonRank(race, e.playerId)!;
                return (
                  <li key={e.playerId} className="flex items-center gap-2.5 text-sm">
                    <span className={cn("w-6 font-mono text-xs", rank === 1 ? "text-motm" : "text-muted-foreground")}>{rank}</span>
                    {p ? (
                      <Link href={`/players/${e.playerId}`} className={cn("min-w-0 flex-1 truncate hover:underline", rank === 1 && "font-semibold")}>
                        {shortName(p.player)}
                      </Link>
                    ) : (
                      <span className="flex-1">—</span>
                    )}
                    <span className="font-mono text-[0.65rem] text-muted-foreground">{POSITION_SHORT(e.position)}</span>
                    <span className="numeral w-12 text-right text-base">{e.score.toFixed(1)}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
