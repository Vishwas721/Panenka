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
    fullName: "Senne Lammens",
    displayName: "Lammens",
    position: "GK",
    team: "Manchester United",
    nationality: "Belgium",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at GK; played full 90 minutes",
  },
  {
    fullName: "Diogo Dalot",
    displayName: "Dalot",
    position: "RB",
    team: "Manchester United",
    nationality: "Portugal",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at RMF/RB; played full 90 minutes",
  },
  {
    fullName: "Harry Maguire",
    displayName: "Maguire",
    position: "CB",
    team: "Manchester United",
    nationality: "England",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at CB; played full 90 minutes",
  },
  {
    fullName: "Matthijs de Ligt",
    displayName: "de Ligt",
    position: "CB",
    team: "Manchester United",
    nationality: "Netherlands",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CB; played full 90 minutes",
  },
  {
    fullName: "Noussair Mazraoui",
    displayName: "Mazraoui",
    position: "RB",
    team: "Manchester United",
    nationality: "Morocco",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at LB; played full 90 minutes",
  },
  {
    fullName: "Casemiro",
    displayName: "Casemiro",
    position: "CDM",
    team: "Manchester United",
    nationality: "Brazil",
    matchRating: 6.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at DMF; played full 90 minutes",
  },
  {
    fullName: "Bruno Fernandes",
    displayName: "Bruno Fernandes",
    position: "CAM",
    team: "Manchester United",
    nationality: "Portugal",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at AMF; played full 90 minutes",
  },
  {
    fullName: "Christian Eriksen",
    displayName: "Eriksen",
    position: "CAM",
    team: "Manchester United",
    nationality: "Denmark",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at AMF; played full 90 minutes",
  },
  {
    fullName: "Alejandro Garnacho",
    displayName: "Garnacho",
    position: "LW",
    team: "Manchester United",
    nationality: "Argentina",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at LWF; subbed off at 70'",
  },
  {
    fullName: "Bryan Mbeumo",
    displayName: "Mbeumo",
    position: "RW",
    team: "Brentford",
    nationality: "Cameroon",
    matchRating: 7.5,
    goals: 1,
    assists: 2,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CF; scored 1 Goal and provided 2 Assists (G 1 A 2); played full 90 minutes",
  },
  {
    fullName: "Benjamin Šeško",
    displayName: "Šeško",
    position: "ST",
    team: "Manchester United",
    nationality: "Slovenia",
    matchRating: 7.5,
    goals: 2,
    assists: 1,
    isMotm: true,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CF; scored 2 Goals and provided 1 Assist (G 2 A 1); Man of the Match (MOTM); played full 90 minutes",
  },

  // 1 Substitute (on at 70')
  {
    fullName: "Marcus Rashford",
    displayName: "Rashford",
    position: "LW",
    team: "Manchester United",
    nationality: "England",
    matchRating: 4.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Alejandro Garnacho",
  },
];

async function main() {
  console.log("Checking/verifying players in Panenka for Match 169...");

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

  console.log("\nLogging Match 169 with 12 player performances...");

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
      "eFootball Match 169 logged from player ratings screenshots (1-3 Away Win; Benjamin Šeško 2G 1A MOTM, Bryan Mbeumo 1G 2A; Debut: Harry Maguire; Sub: Marcus Rashford on at 70' for Alejandro Garnacho)",
    performances,
  });

  console.log(`\nMatch 169 successfully created! ID: ${match.id}`);
  console.log(
    `Score: Opponent ${match.scoreHome} - ${match.scoreAway} Panenka (AWAY WIN)`
  );
  console.log(`Appearances recorded: ${match.performances.length}`);
}

main()
  .catch((e) => {
    console.error("Error logging match 169:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
