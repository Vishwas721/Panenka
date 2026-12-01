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
    matchRating: 7.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at GK; kept clean sheet; played full 90 minutes",
  },
  {
    fullName: "Luis Henrique",
    displayName: "Luis Henrique",
    position: "RB",
    team: "Inter Milan",
    nationality: "Brazil",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at RB; clean sheet; played full 90 minutes",
  },
  {
    fullName: "Dayot Upamecano",
    displayName: "Upamecano",
    position: "CB",
    team: "FC Bayern München",
    nationality: "France",
    matchRating: 6.5,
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
    matchRating: 6.5,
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
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CB; clean sheet; played full 90 minutes",
  },
  {
    fullName: "Javier Zanetti",
    displayName: "Zanetti",
    position: "RB",
    team: "Inter Milan",
    nationality: "Argentina",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at LB/RB; clean sheet; played full 90 minutes",
  },
  {
    fullName: "Frenkie de Jong",
    displayName: "de Jong",
    position: "CDM",
    team: "FC Barcelona",
    nationality: "Netherlands",
    matchRating: 7.0,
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
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at AMF; subbed off at 70'",
  },
  {
    fullName: "Francisco Conceição",
    displayName: "Conceição",
    position: "RW",
    team: "Juventus",
    nationality: "Portugal",
    matchRating: 6.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at RWF; subbed off at 70'",
  },
  {
    fullName: "Vinícius Júnior",
    displayName: "Vinícius Jr.",
    position: "LW",
    team: "Real Madrid",
    nationality: "Brazil",
    matchRating: 7.0,
    goals: 0,
    assists: 1,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at CF/LW; provided 1 Assist (A 1); subbed off at 70'",
  },
  {
    fullName: "Soufiane Rahimi",
    displayName: "Rahimi",
    position: "LW",
    team: "Al-Ain",
    nationality: "Morocco",
    matchRating: 7.5,
    goals: 1,
    assists: 0,
    isMotm: true,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CF; scored 1 Goal (G 1); Man of the Match (MOTM); played full 90 minutes",
  },

  // 3 Substitutes (all on at 70')
  {
    fullName: "Franck Ribéry",
    displayName: "Ribéry",
    position: "CAM",
    team: "Fiorentina",
    nationality: "France",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Alan Patrick",
  },
  {
    fullName: "Dejan Kuluševski",
    displayName: "Kuluševski",
    position: "RW",
    team: "Tottenham Hotspur",
    nationality: "Sweden",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Francisco Conceição",
  },
  {
    fullName: "Kai Havertz",
    displayName: "Havertz",
    position: "CAM",
    team: "Arsenal",
    nationality: "Germany",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Vinícius Júnior",
  },
];

async function main() {
  console.log("Checking/verifying players in Panenka for Match 156...");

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

  console.log("\nLogging Match 156 with 14 player performances...");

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
    venue: "AWAY",
    scoreHome: 0,
    scoreAway: 1,
    status: "COMPLETED",
    notes:
      "eFootball Match 156 logged from player ratings screenshots (0-1 Away Win & Clean Sheet; Soufiane Rahimi 1G MOTM, Vinícius Júnior 1A, Joan García 7.5 clean sheet debut; Debut: Joan García; Subs: Franck Ribéry, Dejan Kuluševski, Kai Havertz on at 70' for Alan Patrick, Francisco Conceição, Vinícius Júnior)",
    performances,
  });

  console.log(`\nMatch 156 successfully created! ID: ${match.id}`);
  console.log(
    `Score: Opponent ${match.scoreHome} - ${match.scoreAway} Panenka (AWAY WIN & CLEAN SHEET)`
  );
  console.log(`Appearances recorded: ${match.performances.length}`);
}

main()
  .catch((e) => {
    console.error("Error logging match 156:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
