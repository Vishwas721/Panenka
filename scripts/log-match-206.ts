import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro Martínez", rating: 7.5, g: 1, a: 1, motm: true },
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 7.0, g: 1, a: 1 },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 6.5 },
  { id: "cmxlolysc0000og10ufmmgh1b", name: "Willian Pacho", rating: 6.0 },
  { id: "cmvdjdci60002ogx4cxs1amub", name: "Rúben Dias", rating: 6.0 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 6.0 },
  { id: "cmxkm7kqd0002ogk80wtjkmbg", name: "John Stones", rating: 6.0 },
  { id: "cmwabut9y0000og94hdr43k61", name: "Denis Zakaria", rating: 6.0 },
  { id: "cmvdjkao30000ognkwfi2w1re", name: "Giuliano Simeone", rating: 6.0 },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 6.0 },
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 5.5 },
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 4.5, sub: true },
];

logMatch(206, {
  venue: "HOME",
  us: 2,
  them: 1,
  summary: "2-1 Home Win — Lautaro Martínez 1G 1A MOTM, Salah 1G 1A",
  lines,
});
