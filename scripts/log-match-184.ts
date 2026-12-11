import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxj7lnyk0005og1gig7cvtdg", name: "Raoul Bellanova", rating: 7.0, g: 1 },
  { id: "cmvc3f9820001og0c8v2rufwa", name: "Jamal Musiala", rating: 7.0, g: 1, motm: true },
  { id: "cmvc3f98m0007og0clj7md8a7", name: "Moisés Caicedo", rating: 6.5 },
  { id: "cmxj7lnuq0000og1g7kq2vto6", name: "Federico Valverde", rating: 6.0 },
  { id: "cmw6f5vsn0004ogsgyukk5xiv", name: "Guti", rating: 6.0 },
  { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Dejan Kuluševski", rating: 6.0 },
  { id: "cmxj7lnwm0002og1gi58u5x8z", name: "Robin Le Normand", rating: 6.0 },
  { id: "cmvdjdcj1000aogx4wzff1bz0", name: "Manuel Akanji", rating: 6.0 },
  { id: "cmw51ol6e0000ogagrxhr992y", name: "Levi Colwill", rating: 6.0 },
  { id: "cmxj7lnxj0003og1ggwq3uajj", name: "Ansu Fati", rating: 6.0 },
  { id: "cmxd0yhih0001ogl42xwu0vhr", name: "Fermín López", rating: 6.0, sub: true },
  { id: "cmxj7lnvn0001og1g4525770r", name: "Gustav Isaksen", rating: 6.0, sub: true },
  { id: "cmwabgq6o0000og5o0mam1pde", name: "Gabriel Jesus", rating: 5.5, sub: true },
  { id: "cmxj7lny10004og1ggw9njdf2", name: "Ivan Provedel", rating: 5.0 },
];

logMatch(184, {
  venue: "AWAY",
  us: 2,
  them: 1,
  summary: "1-2 Away Win — Musiala 1G MOTM, Bellanova 1G",
  lines,
});
