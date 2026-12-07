import { prisma } from "../src/server/db/client";
import { createPlayer, createMatch } from "../src/server/services";
import type { Position, AppearanceStatus } from "@prisma/client";

interface PlayerData {
  fullName: string;
  displayName: string;
  position: Position;
  team: string;
  nationality: string;
  matchRating: number;
  goals: number;
  assists: number;
  isMotm: boolean;
  status: AppearanceStatus;
  minutesPlayed: number;
  notes?: string;
}

const matchPlayers: PlayerData[] = [
  // 11 Starters
  {
    fullName: "Joan García",
    displayName: "Joan García",
    position: "GK",
    team: "FC Barcelona",
    nationality: "Spain",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at GK; kept clean sheet; played full 90 minutes",
  },
  {
    fullName: "Dayot Upamecano",
    displayName: "Upamecano",
    position: "CB",
    team: "FC Bayern München",
    nationality: "France",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CB; clean sheet; played full 90 minutes",
  },
  {
    fullName: "Nehuén Pérez",
    displayName: "Nehuén Pérez",
    position: "CB",
    team: "FC Porto",
    nationality: "Argentina",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CB; clean sheet; played full 90 minutes",
  },
  {
    fullName: "Rúben Dias",
    displayName: "Dias",
    position: "CB",
    team: "Manchester City",
    nationality: "Portugal",
    matchRating: 4.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CB; clean sheet; played full 90 minutes",
  },
  {
    fullName: "Raphaël Guerreiro",
    displayName: "Guerreiro",
    position: "LB",
    team: "FC Bayern München",
    nationality: "Portugal",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at LB; clean sheet; played full 90 minutes",
  },
  {
    fullName: "Frenkie de Jong",
    displayName: "de Jong",
    position: "CDM",
    team: "FC Barcelona",
    nationality: "Netherlands",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CMF; played full 90 minutes",
  },
  {
    fullName: "Alan Patrick",
    displayName: "Alan Patrick",
    position: "CAM",
    team: "Internacional",
    nationality: "Brazil",
    matchRating: 6.5,
    goals: 1,
    assists: 1,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at AMF; scored 1 Goal and provided 1 Assist (G 1 A 1); subbed off at 70'",
  },
  {
    fullName: "Dejan Kuluševski",
    displayName: "Kuluševski",
    position: "RW",
    team: "Tottenham Hotspur",
    nationality: "Sweden",
    matchRating: 7.0,
    goals: 1,
    assists: 2,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at RWF; scored 1 Goal and provided 2 Assists (G 1 A 2); subbed off at 70'",
  },
  {
    fullName: "Kai Havertz",
    displayName: "Havertz",
    position: "CAM",
    team: "Arsenal",
    nationality: "Germany",
    matchRating: 6.5,
    goals: 0,
    assists: 1,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CF; provided 1 Assist (A 1); played full 90 minutes",
  },
  {
    fullName: "Vinícius Júnior",
    displayName: "Vinícius Jr.",
    position: "LW",
    team: "Real Madrid",
    nationality: "Brazil",
    matchRating: 6.5,
    goals: 1,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at CF/LW; scored 1 Goal (G 1); subbed off at 70'",
  },
  {
    fullName: "Lautaro Martínez",
    displayName: "Lautaro Martínez",
    position: "ST",
    team: "Inter Milan",
    nationality: "Argentina",
    matchRating: 8.5,
    goals: 3,
    assists: 1,
    isMotm: true,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CF; scored 3 Goals and provided 1 Assist (G 3 A 1); Man of the Match (MOTM); played full 90 minutes",
  },

  // 3 Substitutes (all on at 70')
  {
    fullName: "Soufiane Rahimi",
    displayName: "Rahimi",
    position: "LW",
    team: "Al-Ain",
    nationality: "Morocco",
    matchRating: 6.5,
    goals: 0,
    assists: 2,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Vinícius Júnior; provided 2 Assists (A 2)",
  },
  {
    fullName: "Francisco Conceição",
    displayName: "Conceição",
    position: "RW",
    team: "Juventus",
    nationality: "Portugal",
    matchRating: 6.5,
    goals: 1,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Dejan Kuluševski; scored 1 Goal (G 1)",
  },
  {
    fullName: "Scott McTominay",
    displayName: "McTominay",
    position: "ST",
    team: "Manchester United",
    nationality: "Scotland",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Alan Patrick",
  },
];

async function main() {
  console.log("Checking/verifying players in Panenka for Match 174...");

  const playerIds: { [name: string]: string } = {};

  for (const p of matchPlayers) {
    const existing = await prisma.player.findFirst({
      where: {
        OR: [
          { fullName: { equals: p.fullName, mode: "insensitive" } },
          { displayName: { equals: p.displayName, mode: "insensitive" } },
        ],
      },
    });

    if (existing) {
      console.log(`Player found: ${existing.fullName} (${existing.id})`);
      playerIds[p.fullName] = existing.id;
    } else {
      const created = await createPlayer({
        fullName: p.fullName,
        displayName: p.displayName,
        position: p.position,
        team: p.team,
        nationality: p.nationality,
      });
      console.log(`Created new player: ${created.fullName} (${created.id})`);
      playerIds[p.fullName] = created.id;
    }
  }

  console.log("\nLogging Match 174 with 14 player performances...");

  const performances = matchPlayers.map((p) => ({
    playerId: playerIds[p.fullName]!,
    appearanceStatus: p.status,
    minutesPlayed: p.minutesPlayed,
    goals: p.goals,
    assists: p.assists,
    rating: p.matchRating,
    isMotm: p.isMotm,
    notes: p.notes,
  }));

  const match = await createMatch({
    date: new Date(),
    opponent: "Division Rival",
    venue: "HOME",
    scoreHome: 7,
    scoreAway: 0,
    status: "COMPLETED",
    notes:
      "eFootball Match 174 logged from player ratings screenshots (7-0 Home Win & Clean Sheet; Lautaro Martínez 3G 1A MOTM, Dejan Kuluševski 1G 2A, Alan Patrick 1G 1A, Vinícius Júnior 1G, Francisco Conceição 1G off bench, Kai Havertz 1A, Soufiane Rahimi 2A off bench; Subs: Soufiane Rahimi, Francisco Conceição, Scott McTominay on at 70' for Vinícius Júnior, Dejan Kuluševski, Alan Patrick)",
    performances,
  });

  console.log(`\nMatch 174 successfully created! ID: ${match.id}`);
  console.log(
    `Score: Panenka ${match.scoreHome} - ${match.scoreAway} Opponent (HOME WIN & CLEAN SHEET)`
  );
  console.log(`Appearances recorded: ${match.performances.length}`);
}

main()
  .catch((e) => {
    console.error("Error logging match 174:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
