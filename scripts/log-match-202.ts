import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 6.5, a: 1 },
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 6.5, g: 1 },
  { id: "cmvdjdci60002ogx4cxs1amub", name: "Rúben Dias", rating: 6.0 },
  { id: "cmvf3a6dx0000ogmks9qmx411", name: "Sandro Tonali", rating: 6.0 },
  { id: "cmw6g7af20000ogoggntv2imh", name: "Anatolii Trubin", rating: 5.5 },
  { id: "cmxkm9tdr0000og6szx8lrwbw", name: "Ayrton Lucas", rating: 5.5, sub: true },
  { id: "cmwuqfz650000ogykmh25vsvx", name: "Lutsharel Geertruida", rating: 5.0 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 5.0 },
  { id: "cmxkm7kqd0002ogk80wtjkmbg", name: "John Stones", rating: 5.0 },
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 5.0 },
  { id: "cmxkmbew20000og2c15u8n2jp", name: "Juan Foyth", rating: 5.0, sub: true },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 5.0, sub: true },
  { id: "cmwvu7krs0009og0g7q541wt9", name: "Benjamín Rollheiser", rating: 4.5 },
  { id: "cmxklqtgw0000ogjc6jc4vrj5", name: "Erling Haaland", rating: 4.5 },
];

logMatch(202, {
  venue: "AWAY",
  us: 1,
  them: 3,
  summary: "3-1 Away Loss — Ronaldo 1G, Aubameyang 1A",
  lines,
});
