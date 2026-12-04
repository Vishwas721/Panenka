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
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at GK; played full 90 minutes",
  },
  {
    fullName: "Diogo Dalot",
    displayName: "Dalot",
    position: "RB",
    team: "Manchester United",
    nationality: "Portugal",
    matchRating: 4.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at RMF/RB; played full 90 minutes",
  },
  {
    fullName: "Matthijs de Ligt",
    displayName: "de Ligt",
    position: "CB",
    team: "Manchester United",
    nationality: "Netherlands",
    matchRating: 6.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CB; played full 90 minutes",
  },
  {
    fullName: "Lisandro Martínez",
    displayName: "Lisandro Martínez",
    position: "CB",
    team: "Manchester United",
    nationality: "Argentina",
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at CB; played full 90 minutes",
  },
  {
    fullName: "Noussair Mazraoui",
    displayName: "Mazraoui",
    position: "RB",
    team: "Manchester United",
    nationality: "Morocco",
    matchRating: 4.5,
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
    matchRating: 5.0,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at DMF; played full 90 minutes",
  },
  {
    fullName: "Kobbie Mainoo",
    displayName: "Mainoo",
    position: "CM",
    team: "Manchester United",
    nationality: "England",
    matchRating: 6.5,
    goals: 0,
    assists: 1,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Panenka Debut; started at CMF; provided 1 Assist (A 1); played full 90 minutes",
  },
  {
    fullName: "Bruno Fernandes",
    displayName: "Bruno Fernandes",
    position: "CAM",
    team: "Manchester United",
    nationality: "Portugal",
    matchRating: 6.5,
    goals: 0,
    assists: 1,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Panenka Debut; started at AMF; provided 1 Assist (A 1); subbed off at 70'",
  },
  {
    fullName: "Wayne Rooney",
    displayName: "Rooney",
    position: "RW",
    team: "Manchester United",
    nationality: "England",
    matchRating: 6.5,
    goals: 0,
    assists: 2,
    isMotm: false,
    status: "STARTED",
    minutesPlayed: 90,
    notes: "Started at CF; provided 2 Assists (A 2); played full 90 minutes",
  },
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
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Started at CF; subbed off at 70'",
  },
  {
    fullName: "Benjamin Šeško",
    displayName: "Šeško",
    position: "ST",
    team: "Manchester United",
    nationality: "Slovenia",
    matchRating: 8.5,
    goals: 4,
    assists: 0,
    isMotm: true,
    status: "STARTED",
    minutesPlayed: 70,
    notes: "Panenka Debut; started at CF; scored 4 Goals (G 4); Man of the Match (MOTM); subbed off at 70'",
  },

  // 3 Substitutes (all on at 70')
  {
    fullName: "Mason Mount",
    displayName: "Mount",
    position: "CAM",
    team: "Manchester United",
    nationality: "England",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Bruno Fernandes",
  },
  {
    fullName: "Bryan Mbeumo",
    displayName: "Mbeumo",
    position: "RW",
    team: "Brentford",
    nationality: "Cameroon",
    matchRating: 5.5,
    goals: 0,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Subbed on at 70' for Marcus Rashford",
  },
  {
    fullName: "Matheus Cunha",
    displayName: "Matheus Cunha",
    position: "CAM",
    team: "Manchester United",
    nationality: "Brazil",
    matchRating: 6.5,
    goals: 1,
    assists: 0,
    isMotm: false,
    status: "SUBSTITUTE_USED",
    minutesPlayed: 20,
    notes: "Panenka Debut; subbed on at 70' for Benjamin Šeško; scored 1 Goal (G 1)",
  },
];

async function main() {
  console.log("Checking/verifying players in Panenka for Match 159...");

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

  console.log("\nLogging Match 159 with 14 player performances...");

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
    scoreHome: 3,
    scoreAway: 5,
    status: "COMPLETED",
    notes:
      "eFootball Match 159 logged from player ratings screenshots (3-5 Away Win; Benjamin Šeško 4G MOTM on debut, Matheus Cunha 1G off bench on debut, Wayne Rooney 2A, Bruno Fernandes 1A, Kobbie Mainoo 1A; 7 Debuts: Benjamin Šeško, Bruno Fernandes, Kobbie Mainoo, Matheus Cunha, Senne Lammens, Lisandro Martínez, Diogo Dalot; Subs: Mason Mount, Bryan Mbeumo, Matheus Cunha on at 70' for Bruno Fernandes, Marcus Rashford, Benjamin Šeško)",
    performances,
  });

  console.log(`\nMatch 159 successfully created! ID: ${match.id}`);
  console.log(
    `Score: Opponent ${match.scoreHome} - ${match.scoreAway} Panenka (AWAY WIN)`
  );
  console.log(`Appearances recorded: ${match.performances.length}`);
}

main()
  .catch((e) => {
    console.error("Error logging match 159:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
