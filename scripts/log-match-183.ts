import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxj7lnvn0001og1g4525770r", name: "Gustav Isaksen", rating: 7.5, g: 1, motm: true },
  { id: "cmxj7lnwm0002og1gi58u5x8z", name: "Robin Le Normand", rating: 7.0 },
  {
    create: {
      fullName: "Takashi Usami",
      displayName: "Takashi Usami",
      position: "CAM",
      team: "Gamba Osaka",
      nationality: "Japan",
    },
    name: "Takashi Usami",
    rating: 7.0,
    a: 1,
  },
  { id: "cmvc3f98m0007og0clj7md8a7", name: "Moisés Caicedo", rating: 6.5 },
  { id: "cmvc3f9820001og0c8v2rufwa", name: "Jamal Musiala", rating: 6.5, sub: true },
  { id: "cmxj7lny10004og1ggw9njdf2", name: "Ivan Provedel", rating: 6.0 },
  { id: "cmvc3f998000cog0cgazlhkdi", name: "Federico Dimarco", rating: 6.0 },
  { id: "cmxj7lnyk0005og1gig7cvtdg", name: "Raoul Bellanova", rating: 6.0 },
  { id: "cmw6f5vsn0004ogsgyukk5xiv", name: "Guti", rating: 6.0 },
  {
    create: {
      fullName: "Cihan Çanak",
      displayName: "Cihan Çanak",
      position: "RW",
      team: "Trabzonspor",
      nationality: "Turkey",
    },
    name: "Cihan Çanak",
    rating: 6.0,
  },
  { id: "cmvdjdcj1000aogx4wzff1bz0", name: "Manuel Akanji", rating: 5.5 },
  { id: "cmxj7lnxj0003og1ggwq3uajj", name: "Ansu Fati", rating: 5.5 },
  { id: "cmwabgq6o0000og5o0mam1pde", name: "Gabriel Jesus", rating: 5.0, sub: true },
];

logMatch(183, {
  venue: "AWAY",
  us: 1,
  them: 0,
  summary: "0-1 Away Win & Clean Sheet — Isaksen 1G MOTM, Usami debut 1A",
  lines,
});
