import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmx998ady0003ogc42oj3vq5o", name: "Kobbie Mainoo", rating: 6.5, g: 1, a: 1 },
  { id: "cmxklqtgw0000ogjc6jc4vrj5", name: "Erling Haaland", rating: 6.5, g: 1 },
  { id: "cmwgho7t30000ogo4jkyjah7y", name: "Didier Drogba", rating: 6.5, a: 1 },
  { id: "cmxj8id9k0008ogis0mg357zx", name: "Radosław Majecki", rating: 6.0 },
  { id: "cmxklqti10005ogjcc5jn45yi", name: "William Saliba", rating: 6.0 },
  { id: "cmxklqtic0007ogjcigng8qd1", name: "Daniele Rugani", rating: 6.0 },
  { id: "cmxklqthc0002ogjcrz2smmve", name: "Joaquín Piquerez", rating: 6.0 },
  { id: "cmxklqth50001ogjcspdtjpx5", name: "Mattia Zaccagni", rating: 6.0 },
  { id: "cmxklqthp0003ogjcfg47td04", name: "Claude Makélélé", rating: 5.5 },
  { id: "cmxklqthx0004ogjcohk5xbmp", name: "Jules Koundé", rating: 5.0 },
  {
    create: {
      fullName: "Jeremie Frimpong",
      displayName: "Jeremie Frimpong",
      position: "RW",
      team: "Bayer Leverkusen",
      nationality: "Netherlands",
    },
    name: "Jeremie Frimpong",
    rating: 5.0,
  },
  { id: "cmxklrkc60001ogf8akp4wxy3", name: "Marko Arnautović", rating: 5.0, sub: true },
];

logMatch(195, {
  venue: "HOME",
  us: 2,
  them: 4,
  summary: "2-4 Home Loss — Mainoo 1G 1A, Haaland 1G, Drogba 1A, Frimpong debut",
  lines,
});
