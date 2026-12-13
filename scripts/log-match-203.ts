import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 7.5, g: 2, motm: true },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 7.0, g: 1 },
  { id: "cmxkm7kqd0002ogk80wtjkmbg", name: "John Stones", rating: 6.5, a: 1 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 6.0 },
  { id: "cmvf3a6dx0000ogmks9qmx411", name: "Sandro Tonali", rating: 6.0, sub: true },
  { id: "cmxkm7kqn0004ogk8du7ykalr", name: "Pedri", rating: 6.0 },
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 6.0 },
  { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro Martínez", rating: 6.0, sub: true },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.5 },
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 5.5 },
  {
    create: {
      fullName: "Willian Pacho",
      displayName: "Willian Pacho",
      position: "CB",
      team: "Paris Saint-Germain",
      nationality: "Ecuador",
    },
    name: "Willian Pacho",
    rating: 5.0,
  },
  { id: "cmvdjdci60002ogx4cxs1amub", name: "Rúben Dias", rating: 5.0 },
  { id: "cmwabut9y0000og94hdr43k61", name: "Denis Zakaria", rating: 5.0 },
];

logMatch(203, {
  venue: "HOME",
  us: 3,
  them: 1,
  summary: "3-1 Home Win — Ronaldo 2G MOTM, Forlán 1G, Stones 1A, Pacho debut",
  lines,
});
