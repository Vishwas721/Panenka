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
    fullName: "Takumi Nagaishi",
    displayName: "Nagaishi",
    position: "GK",
    team: "Avispa Fukuoka",
    nationality: "Japan",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at GK; played full 90 minutes",
  },
  {
    fullName: "Javier Zanetti",
    displayName: "Zanetti",
    position: "RB",
    team: "Inter Milan",
    nationality: "Argentina",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at LB/RB; played full 90 minutes",
  },
  {
    fullName: "Stefan de Vrij",
    displayName: "de Vrij",
    position: "CB",
    team: "Inter Milan",
    nationality: "Netherlands",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at CB; played full 90 minutes",
  },
  {
    fullName: "Rúben Dias",
    displayName: "Dias",
    position: "CB",
    team: "Manchester City",
    nationality: "Portugal",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CB; played full 90 minutes",
  },
  {
    fullName: "Eren Elmalı",
    displayName: "Elmalı",
    position: "LB",
    team: "Trabzonspor",
    nationality: "Turkey",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at LB; played full 90 minutes",
  },
  {
    fullName: "Frenkie de Jong",
    displayName: "de Jong",
    position: "CM",
    team: "FC Barcelona",
    nationality: "Netherlands",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at CMF; played full 90 minutes",
  },
  {
    fullName: "Gavi",
    displayName: "Gavi",
    position: "CM",
    team: "FC Barcelona",
    nationality: "Spain",
    matchRating: 6.5,
    goals: 0,
    assists: 1,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CMF; provided 1 Assist (A 1); played full 90 minutes",
  },
  {
    fullName: "Vinícius Júnior",
    displayName: "Vinícius Jr.",
    position: "LW",
    team: "Real Madrid",
    nationality: "Brazil",
    matchRating: 6.5,
    goals: 0,
    assists: 1,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CF/LW; provided 1 Assist (A 1); played full 90 minutes",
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
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at RWF; scored 1 Goal (G 1); subbed off at 70'",
  },
  {
    fullName: "Kai Havertz",
    displayName: "Havertz",
    position: "LW",
    team: "Arsenal",
    nationality: "Germany",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at CF; subbed off at 70'",
  },
  {
    fullName: "Lautaro Martínez",
    displayName: "Lautaro Martínez",
    position: "ST",
    team: "Inter Milan",
    nationality: "Argentina",
    matchRating: 7.5,
    goals: 2,
    assists: 1,
    isMotm: true,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at CF; scored 2 Goals and provided 1 Assist (G 2 A 1); Man of the Match (MOTM); subbed off at 70'",
  },

  // 3 Substitutes (all on at 70')
  {
    fullName: "Franck Ribéry",
    displayName: "Ribéry",
    position: "CAM",
    team: "Fiorentina",
    nationality: "France",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Francisco Conceição",
  },
  {
    fullName: "Scott McTominay",
    displayName: "McTominay",
    position: "ST",
    team: "Manchester United",
    nationality: "Scotland",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Kai Havertz",
  },
  {
    fullName: "Dejan Kuluševski",
    displayName: "Kuluševski",
    position: "RW",
    team: "Tottenham Hotspur",
    nationality: "Sweden",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Panenka Debut; subbed on at 70' for Lautaro Martínez",
  },
];

async function main() {
  console.log("Checking/verifying players in Panenka for Match 150...");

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

  console.log("\nLogging Match 150 with 14 player performances...");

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
    scoreHome: 1,
    scoreAway: 3,
    status: "COMPLETED",
    notes:
      "eFootball Match 150 logged from player ratings screenshots (1-3 Away Win; Lautaro Martínez 2G 1A MOTM, Francisco Conceição 1G, Gavi 1A, Vinícius Júnior 1A; Debuts: Takumi Nagaishi, Stefan de Vrij, Frenkie de Jong, Dejan Kuluševski; Subs: Franck Ribéry, Scott McTominay, Dejan Kuluševski on at 70' for Francisco Conceição, Kai Havertz, Lautaro Martínez)",
    performances,
  });

  console.log(`\nMatch 150 successfully created! ID: ${match.id}`);
  console.log(
    `Score: Opponent ${match.scoreHome} - ${match.scoreAway} Panenka (AWAY WIN)`
  );
  console.log(`Appearances recorded: ${match.performances.length}`);
}

main()
  .catch((e) => {
    console.error("Error logging match 150:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
