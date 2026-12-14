import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 7.0, g: 1, a: 2 },
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 7.0, g: 1 },
  { id: "cmvdjkao30000ognkwfi2w1re", name: "Giuliano Simeone", rating: 6.5, g: 1 },
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 6.5, a: 1 },
  { id: "cmxkm7kqn0004ogk8du7ykalr", name: "Pedri", rating: 6.5, g: 1, sub: true },
  { id: "cmvdjdci60002ogx4cxs1amub", name: "Rúben Dias", rating: 6.0 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 6.0 },
  { id: "cmvf3a6dx0000ogmks9qmx411", name: "Sandro Tonali", rating: 6.0 },
  { id: "cmvnoxeh20003og7o72ov3cay", name: "Dayot Upamecano", rating: 5.5 },
  {
    create: {
      fullName: "Iván Martín",
      displayName: "Iván Martín",
      position: "CAM",
      team: "Girona",
      nationality: "Spain",
    },
    name: "Iván Martín",
    rating: 5.5,
    sub: true,
  },
  { id: "cmxkm9tdr0000og6szx8lrwbw", name: "Ayrton Lucas", rating: 5.5, sub: true },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.0 },
  { id: "cmvc3f992000aog0czwxvqe5o", name: "Achraf Hakimi", rating: 5.0 },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 5.0 },
];

logMatch(207, {
  venue: "AWAY",
  us: 4,
  them: 4,
  summary: "4-4 Away Draw — Salah 1G 2A, Ronaldo/Simeone/Pedri 1G each, Aubameyang 1A, Iván Martín debut",
  lines,
});
