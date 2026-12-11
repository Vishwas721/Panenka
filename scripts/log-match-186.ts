import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvc3f98m0007og0clj7md8a7", name: "Moisés Caicedo", rating: 6.5, a: 1 },
  { id: "cmxj7lnxj0003og1ggwq3uajj", name: "Ansu Fati", rating: 6.5, g: 1 },
  { id: "cmvc3f9820001og0c8v2rufwa", name: "Jamal Musiala", rating: 6.0 },
  { id: "cmxj7lnvn0001og1g4525770r", name: "Gustav Isaksen", rating: 6.0, sub: true },
  { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Dejan Kuluševski", rating: 5.5 },
  { id: "cmxj7lny10004og1ggw9njdf2", name: "Ivan Provedel", rating: 5.0 },
  { id: "cmvdjdcj1000aogx4wzff1bz0", name: "Manuel Akanji", rating: 5.0 },
  { id: "cmvc3f998000cog0cgazlhkdi", name: "Federico Dimarco", rating: 5.0 },
  { id: "cmxj7lnyk0005og1gig7cvtdg", name: "Raoul Bellanova", rating: 5.0 },
  { id: "cmxd0yhih0001ogl42xwu0vhr", name: "Fermín López", rating: 5.0 },
  { id: "cmw6f5vsn0004ogsgyukk5xiv", name: "Guti", rating: 5.0 },
  { id: "cmwvu7krs0009og0g7q541wt9", name: "Benjamín Rollheiser", rating: 5.0, sub: true },
  { id: "cmwabgq6o0000og5o0mam1pde", name: "Gabriel Jesus", rating: 5.0, sub: true },
  { id: "cmxj813zh0000ogygkhc6ydid", name: "Alexander Djiku", rating: 4.5 },
];

logMatch(186, {
  venue: "AWAY",
  us: 1,
  them: 3,
  summary: "3-1 Away Loss — Ansu Fati 1G, Caicedo 1A",
  lines,
});
