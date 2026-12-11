import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvc3f9820001og0c8v2rufwa", name: "Jamal Musiala", rating: 7.5, g: 1, a: 1 },
  { id: "cmxj7lnuq0000og1g7kq2vto6", name: "Federico Valverde", rating: 7.0, g: 1 },
  { id: "cmwabgq6o0000og5o0mam1pde", name: "Gabriel Jesus", rating: 7.0, g: 1 },
  {
    create: {
      fullName: "Nacho Fernández",
      displayName: "Nacho",
      position: "CB",
      team: "Al Qadsiah",
      nationality: "Spain",
    },
    name: "Nacho",
    rating: 6.5,
    a: 1,
  },
  { id: "cmxj7lnwm0002og1gi58u5x8z", name: "Robin Le Normand", rating: 6.0 },
  { id: "cmvdjdcj1000aogx4wzff1bz0", name: "Manuel Akanji", rating: 6.0 },
  { id: "cmvc3f98m0007og0clj7md8a7", name: "Moisés Caicedo", rating: 6.0 },
  { id: "cmxd0yhih0001ogl42xwu0vhr", name: "Fermín López", rating: 6.0 },
  { id: "cmw6f5vsn0004ogsgyukk5xiv", name: "Guti", rating: 6.0 },
  { id: "cmxj7lnvn0001og1g4525770r", name: "Gustav Isaksen", rating: 6.0, sub: true },
  { id: "cmxj7lny10004og1ggw9njdf2", name: "Ivan Provedel", rating: 5.0 },
  { id: "cmxj7lnxj0003og1ggwq3uajj", name: "Ansu Fati", rating: 5.0, sub: true },
  { id: "cmvc3f998000cog0cgazlhkdi", name: "Federico Dimarco", rating: 4.5 },
];

logMatch(187, {
  venue: "AWAY",
  us: 3,
  them: 4,
  summary: "4-3 Away Loss — Musiala 1G 1A, Valverde 1G, Gabriel Jesus 1G, Nacho debut 1A",
  lines,
});
