import { logMatch } from "./lib/log-match";

// 1-5 Away Win; Gabriel Jesus 3G MOTM off bench, Federico Valverde 1G, Guti 1G 1A, Federico Dimarco 1A, Gustav Isaksen 1A; 6 Debuts
logMatch(182, {
  venue: "AWAY",
  us: 5,
  them: 1,
  summary:
    "1-5 Away Win; Gabriel Jesus 3G MOTM off bench, Federico Valverde 1G, Guti 1G 1A, Federico Dimarco 1A, Gustav Isaksen 1A; Debuts: Federico Valverde, Gustav Isaksen, Robin Le Normand, Ansu Fati, Ivan Provedel, Raoul Bellanova",
  lines: [
    { id: "cmwabgq6o0000og5o0mam1pde", name: "Gabriel Jesus", rating: 8.0, g: 3, motm: true, sub: true },
    { id: "cmvc3f998000cog0cgazlhkdi", name: "Dimarco", rating: 6.5, a: 1 },
    {
      create: {
        fullName: "Federico Valverde",
        displayName: "Valverde",
        position: "CM",
        team: "Real Madrid",
        nationality: "Uruguay",
      },
      name: "Valverde",
      rating: 6.5,
      g: 1,
    },
    { id: "cmw6f5vsn0004ogsgyukk5xiv", name: "Guti", rating: 6.5, g: 1, a: 1 },
    {
      create: {
        fullName: "Gustav Isaksen",
        displayName: "Isaksen",
        position: "RW",
        team: "Lazio",
        nationality: "Denmark",
      },
      name: "Isaksen",
      rating: 6.5,
      a: 1,
    },
    {
      create: {
        fullName: "Robin Le Normand",
        displayName: "Le Normand",
        position: "CB",
        team: "Atlético Madrid",
        nationality: "Spain",
      },
      name: "Le Normand",
      rating: 6.0,
    },
    { id: "cmvc3f9820001og0c8v2rufwa", name: "Musiala", rating: 6.0 },
    {
      create: {
        fullName: "Ansu Fati",
        displayName: "Ansu Fati",
        position: "ST",
        team: "AS Monaco",
        nationality: "Spain",
      },
      name: "Ansu Fati",
      rating: 6.0,
    },
    { id: "cmvdjdcj1000aogx4wzff1bz0", name: "Akanji", rating: 5.5 },
    { id: "cmvc3f98m0007og0clj7md8a7", name: "Caicedo", rating: 5.5 },
    { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Kuluševski", rating: 5.5, sub: true },
    { id: "cmwvu7krs0009og0g7q541wt9", name: "Rollheiser", rating: 5.5, sub: true },
    {
      create: {
        fullName: "Ivan Provedel",
        displayName: "Provedel",
        position: "GK",
        team: "Lazio",
        nationality: "Italy",
      },
      name: "Provedel",
      rating: 5.0,
    },
    {
      create: {
        fullName: "Raoul Bellanova",
        displayName: "Bellanova",
        position: "RB",
        team: "Atalanta",
        nationality: "Italy",
      },
      name: "Bellanova",
      rating: 5.0,
    },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
