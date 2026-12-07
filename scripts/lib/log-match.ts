/**
 * Shared helper for the log-match-N scripts.
 * Players are referenced by DB id (resolved beforehand) or created when new,
 * so accent/spelling differences can't create duplicates.
 */
import { prisma } from "../../src/server/db/client";
import { createPlayer, createMatch } from "../../src/server/services";
import type { Position } from "@prisma/client";

export type Line =
  | { id: string; name: string; rating: number; g?: number; a?: number; motm?: boolean; sub?: boolean }
  | { create: { fullName: string; displayName: string; position: Position; team: string; nationality: string }; name: string; rating: number; g?: number; a?: number; motm?: boolean; sub?: boolean };

export async function logMatch(n: number, m: { venue: "HOME" | "AWAY"; us: number; them: number; summary: string; lines: Line[] }) {
  const tag = `eFootball Match ${n} `;
  const dup = await prisma.match.findFirst({ where: { notes: { startsWith: tag } }, select: { id: true } });
  if (dup) throw new Error(`Match ${n} already logged (${dup.id})`);

  const performances = [];
  for (const l of m.lines) {
    let id: string;
    if ("id" in l) id = l.id;
    else {
      const found = await prisma.player.findFirst({ where: { fullName: { equals: l.create.fullName, mode: "insensitive" } } });
      id = found?.id ?? (await createPlayer(l.create as Parameters<typeof createPlayer>[0])).id;
      if (!found) console.log(`Created ${l.create.fullName} (${id})`);
    }
    performances.push({
      playerId: id,
      appearanceStatus: l.sub ? ("SUBSTITUTE_USED" as const) : ("STARTED" as const),
      minutesPlayed: l.sub ? 20 : 90,
      goals: l.g ?? 0,
      assists: l.a ?? 0,
      rating: l.rating,
      isMotm: !!l.motm,
      notes: l.sub ? "Came off the bench" : undefined,
    });
  }

  const match = await createMatch({
    date: new Date(),
    opponent: "Division Rival",
    venue: m.venue,
    scoreHome: m.venue === "HOME" ? m.us : m.them,
    scoreAway: m.venue === "HOME" ? m.them : m.us,
    status: "COMPLETED",
    notes: `${tag}logged from player ratings screenshots (${m.summary})`,
    performances,
  });
  console.log(`Match ${n} created: ${match.id} · ${match.scoreHome}-${match.scoreAway} ${m.venue} · ${match.performances.length} appearances`);
  await prisma.$disconnect();
}
