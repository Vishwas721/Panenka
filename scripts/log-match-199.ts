import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvdjdcj6000cogx4j00k05jb", name: "Cristiano Ronaldo", rating: 7.5, g: 1 },
  {
    create: {
      fullName: "Mohamed Salah",
      displayName: "Mohamed Salah",
      position: "RW",
      team: "Liverpool",
      nationality: "Egypt",
    },
    name: "Mohamed Salah",
    rating: 7.0,
    g: 1,
  },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 6.5 },
  { id: "cmvf3a6dx0000ogmks9qmx411", name: "Sandro Tonali", rating: 6.5, a: 1 },
  { id: "cmx05aki40006og0ccpkya523", name: "Diego Forlán", rating: 6.5, a: 1 },
  {
    create: {
      fullName: "Amir Rrahmani",
      displayName: "Amir Rrahmani",
      position: "CB",
      team: "Napoli",
      nationality: "Kosovo",
    },
    name: "Amir Rrahmani",
    rating: 6.0,
  },
  { id: "cmvdjdci60002ogx4cxs1amub", name: "Rúben Dias", rating: 6.0 },
  {
    create: {
      fullName: "John Stones",
      displayName: "John Stones",
      position: "CB",
      team: "Manchester City",
      nationality: "England",
    },
    name: "John Stones",
    rating: 6.0,
  },
  { id: "cmwvu7krs0009og0g7q541wt9", name: "Benjamín Rollheiser", rating: 6.0 },
  {
    create: {
      fullName: "Pierre-Emerick Aubameyang",
      displayName: "P. E. Aubameyang",
      position: "ST",
      team: "FC Barcelona",
      nationality: "Gabon",
    },
    name: "Pierre-Emerick Aubameyang",
    rating: 5.5,
  },
  { id: "cmxklqtgw0000ogjc6jc4vrj5", name: "Erling Haaland", rating: 5.5, sub: true },
  {
    create: {
      fullName: "Pedri",
      displayName: "Pedri",
      position: "CM",
      team: "FC Barcelona",
      nationality: "Spain",
    },
    name: "Pedri",
    rating: 5.5,
    sub: true,
  },
  { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro Martínez", rating: 5.5, sub: true },
  { id: "cmw4pko3p0001og0wwhwg7hxo", name: "Nico Schlotterbeck", rating: 5.0 },
];

logMatch(199, {
  venue: "AWAY",
  us: 2,
  them: 2,
  summary: "2-2 Away Draw — Ronaldo 1G, Salah debut 1G, Tonali & Forlán 1A each (5 debuts)",
  lines,
});
