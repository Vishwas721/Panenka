import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxj7lnuq0000og1g7kq2vto6", name: "Federico Valverde", rating: 7.5, g: 1, motm: true },
  { id: "cmvc3f98m0007og0clj7md8a7", name: "Moisés Caicedo", rating: 7.0, a: 1 },
  { id: "cmxj7t6ku0001og2olb4md7f2", name: "Cihan Çanak", rating: 7.0, a: 1 },
  { id: "cmwabgq6o0000og5o0mam1pde", name: "Gabriel Jesus", rating: 7.0, g: 1 },
  { id: "cmvc3f998000cog0cgazlhkdi", name: "Federico Dimarco", rating: 6.5 },
  { id: "cmxj7lny10004og1ggw9njdf2", name: "Ivan Provedel", rating: 6.0 },
  { id: "cmxj7lnwm0002og1gi58u5x8z", name: "Robin Le Normand", rating: 6.0 },
  { id: "cmwvu7krs0009og0g7q541wt9", name: "Benjamín Rollheiser", rating: 6.0 },
  { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Dejan Kuluševski", rating: 6.0, sub: true },
  { id: "cmxj7lnxj0003og1ggwq3uajj", name: "Ansu Fati", rating: 6.0, sub: true },
  { id: "cmvc3f9820001og0c8v2rufwa", name: "Jamal Musiala", rating: 6.0, sub: true },
  { id: "cmvdjdcj1000aogx4wzff1bz0", name: "Manuel Akanji", rating: 5.5 },
  { id: "cmw6f5vsn0004ogsgyukk5xiv", name: "Guti", rating: 5.5 },
  {
    create: {
      fullName: "Alexander Djiku",
      displayName: "Alexander Djiku",
      position: "CB",
      team: "Fenerbahçe",
      nationality: "Ghana",
    },
    name: "Alexander Djiku",
    rating: 5.0,
  },
];

logMatch(185, {
  venue: "AWAY",
  us: 2,
  them: 1,
  summary: "1-2 Away Win — Valverde 1G MOTM, Gabriel Jesus 1G, Caicedo & Çanak 1A each",
  lines,
});
