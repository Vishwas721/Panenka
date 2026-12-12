import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 7.0, a: 1 },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 7.0, g: 1 },
  { id: "cmxkm7kq70001ogk89tqu5c2b", name: "Amir Rrahmani", rating: 6.5 },
  { id: "cmvf3a6dx0000ogmks9qmx411", name: "Sandro Tonali", rating: 6.5 },
  { id: "cmvdjdci60002ogx4cxs1amub", name: "Rúben Dias", rating: 6.0 },
  { id: "cmwvu7krs0009og0g7q541wt9", name: "Benjamín Rollheiser", rating: 6.0 },
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 6.0 },
  { id: "cmw6g7af20000ogoggntv2imh", name: "Anatolii Trubin", rating: 5.0 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 5.0 },
  { id: "cmxkm7kqd0002ogk80wtjkmbg", name: "John Stones", rating: 5.0 },
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 5.0 },
  {
    create: {
      fullName: "Ayrton Lucas",
      displayName: "Ayrton Lucas",
      position: "LB",
      team: "Flamengo",
      nationality: "Brazil",
    },
    name: "Ayrton Lucas",
    rating: 5.0,
    sub: true,
  },
  { id: "cmxkm7kqn0004ogk8du7ykalr", name: "Pedri", rating: 5.0, sub: true },
  { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro Martínez", rating: 5.0, sub: true },
];

logMatch(200, {
  venue: "AWAY",
  us: 1,
  them: 2,
  summary: "2-1 Away Loss — Forlán 1G, Ronaldo 1A, Ayrton Lucas debut",
  lines,
});
