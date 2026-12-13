import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 8.5, g: 3 },
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 6.5, a: 1 },
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 6.5, a: 1 },
  { id: "cmxlolysc0000og10ufmmgh1b", name: "Willian Pacho", rating: 6.0 },
  { id: "cmwabut9y0000og94hdr43k61", name: "Denis Zakaria", rating: 6.0 },
  { id: "cmxkm7kqn0004ogk8du7ykalr", name: "Pedri", rating: 5.5, sub: true },
  { id: "cmxkmbew20000og2c15u8n2jp", name: "Juan Foyth", rating: 5.5, sub: true },
  { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro Martínez", rating: 5.5, sub: true },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.0 },
  { id: "cmvdjdci60002ogx4cxs1amub", name: "Rúben Dias", rating: 5.0 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 5.0 },
  { id: "cmxkm7kqd0002ogk80wtjkmbg", name: "John Stones", rating: 5.0 },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 4.5 },
  { id: "cmvnobg5b0006og7g7kfhzgus", name: "Mikel Oyarzabal", rating: 4.0 },
];

logMatch(204, {
  venue: "AWAY",
  us: 3,
  them: 4,
  summary: "4-3 Away Loss — Ronaldo 3G, Aubameyang & Salah 1A each",
  lines,
});
