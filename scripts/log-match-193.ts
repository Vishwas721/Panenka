import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmwgho7t30000ogo4jkyjah7y", name: "Didier Drogba", rating: 6.5, g: 1 },
  {
    create: {
      fullName: "Erling Haaland",
      displayName: "Erling Haaland",
      position: "ST",
      team: "Manchester City",
      nationality: "Norway",
    },
    name: "Erling Haaland",
    rating: 6.5,
    g: 1,
  },
  {
    create: {
      fullName: "Mattia Zaccagni",
      displayName: "Mattia Zaccagni",
      position: "LW",
      team: "Lazio",
      nationality: "Italy",
    },
    name: "Mattia Zaccagni",
    rating: 6.5,
    a: 1,
    sub: true,
  },
  {
    create: {
      fullName: "Joaquín Piquerez",
      displayName: "Joaquín Piquerez",
      position: "LB",
      team: "Palmeiras",
      nationality: "Uruguay",
    },
    name: "Joaquín Piquerez",
    rating: 6.0,
  },
  {
    create: {
      fullName: "Claude Makélélé",
      displayName: "Claude Makélélé",
      position: "CDM",
      team: "Chelsea",
      nationality: "France",
    },
    name: "Claude Makélélé",
    rating: 6.0,
  },
  {
    create: {
      fullName: "Jules Koundé",
      displayName: "Jules Koundé",
      position: "RB",
      team: "FC Barcelona",
      nationality: "France",
    },
    name: "Jules Koundé",
    rating: 6.0,
  },
  {
    create: {
      fullName: "William Saliba",
      displayName: "William Saliba",
      position: "CB",
      team: "Arsenal",
      nationality: "France",
    },
    name: "William Saliba",
    rating: 5.5,
    sub: true,
  },
  {
    create: {
      fullName: "Adam Marušić",
      displayName: "Adam Marušić",
      position: "RB",
      team: "Lazio",
      nationality: "Montenegro",
    },
    name: "Adam Marušić",
    rating: 5.5,
  },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.0 },
  {
    create: {
      fullName: "Daniele Rugani",
      displayName: "Daniele Rugani",
      position: "CB",
      team: "Ajax",
      nationality: "Italy",
    },
    name: "Daniele Rugani",
    rating: 5.0,
  },
  { id: "cmvuokg1c0000ogbg2huay413", name: "Vanderson", rating: 5.0 },
  { id: "cmx998ady0003ogc42oj3vq5o", name: "Kobbie Mainoo", rating: 5.0 },
  { id: "cmw7nog8g0000ogqgn9cwt81w", name: "Rúben Neves", rating: 5.0, sub: true },
  { id: "cmwmba3ec0002ogfo3vfo6wrb", name: "Jhon Jhon", rating: 5.0 },
  {
    create: {
      fullName: "Luis Alberto",
      displayName: "Luis Alberto",
      position: "CM",
      team: "Al-Duhail",
      nationality: "Spain",
    },
    name: "Luis Alberto",
    rating: 5.0,
    sub: true,
  },
];

logMatch(193, {
  venue: "HOME",
  us: 2,
  them: 6,
  summary: "2-6 Home Loss — Drogba 1G, Haaland debut 1G, Zaccagni debut 1A (9 debuts)",
  lines,
});
