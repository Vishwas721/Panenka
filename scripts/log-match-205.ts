import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvf3a6dx0000ogmks9qmx411", name: "Sandro Tonali", rating: 7.5, a: 1 },
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 7.5, g: 1, motm: true },
  { id: "cmvdjkao30000ognkwfi2w1re", name: "Giuliano Simeone", rating: 7.0, g: 1, sub: true },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 6.5 },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 6.5, a: 1 },
  { id: "cmxlolysc0000og10ufmmgh1b", name: "Willian Pacho", rating: 6.0 },
  { id: "cmvnoxeh20003og7o72ov3cay", name: "Dayot Upamecano", rating: 6.0 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 6.0 },
  { id: "cmxkmbew20000og2c15u8n2jp", name: "Juan Foyth", rating: 6.0 },
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 6.0 },
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 6.0 },
  { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro Martínez", rating: 6.0, sub: true },
  { id: "cmxkm9tdr0000og6szx8lrwbw", name: "Ayrton Lucas", rating: 6.0, sub: true },
  { id: "cmxkm7kqn0004ogk8du7ykalr", name: "Pedri", rating: 5.0 },
];

logMatch(205, {
  venue: "AWAY",
  us: 2,
  them: 0,
  summary: "0-2 Away Win & Clean Sheet — Ronaldo 1G MOTM, Simeone 1G (Sub), Tonali & Forlán 1A each",
  lines,
});
