import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxkm7kqi0003ogk866ja7sjc", name: "Pierre-Emerick Aubameyang", rating: 7.5, g: 1, a: 1, motm: true },
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 7.0, g: 1 },
  { id: "cmxkm7kpy0000ogk8iko9jbrr", name: "Mohamed Salah", rating: 7.0, a: 1, sub: true },
  { id: "cmwuqfz650000ogykmh25vsvx", name: "Lutsharel Geertruida", rating: 6.0 },
  {
    create: {
      fullName: "Juan Foyth",
      displayName: "Juan Foyth",
      position: "RB",
      team: "Villarreal",
      nationality: "Argentina",
    },
    name: "Juan Foyth",
    rating: 6.0,
  },
  { id: "cmvf3a6dx0000ogmks9qmx411", name: "Sandro Tonali", rating: 6.0 },
  { id: "cmxkm9tdr0000og6szx8lrwbw", name: "Ayrton Lucas", rating: 6.0, sub: true },
  { id: "cmwvu7krs0009og0g7q541wt9", name: "Benjamín Rollheiser", rating: 5.5, sub: true },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.0 },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 5.0 },
  { id: "cmxkm7kqn0004ogk8du7ykalr", name: "Pedri", rating: 5.0 },
  { id: "cmxkm7kq70001ogk89tqu5c2b", name: "Amir Rrahmani", rating: 4.5 },
  { id: "cmxklrkc60001ogf8akp4wxy3", name: "Marko Arnautović", rating: 4.5 },
];

logMatch(201, {
  venue: "AWAY",
  us: 2,
  them: 1,
  summary: "1-2 Away Win — Aubameyang 1G 1A MOTM, Ronaldo 1G, Salah 1A, Foyth debut",
  lines,
});
