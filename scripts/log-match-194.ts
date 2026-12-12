import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmwgho7t30000ogo4jkyjah7y", name: "Didier Drogba", rating: 8.5, g: 3, motm: true },
  {
    create: {
      fullName: "Malik Tillman",
      displayName: "Malik Tillman",
      position: "CAM",
      team: "PSV Eindhoven",
      nationality: "United States",
    },
    name: "Malik Tillman",
    rating: 7.5,
    g: 1,
    a: 1,
  },
  { id: "cmxklqtik0008ogjcm69pl34l", name: "Luis Alberto", rating: 7.0, a: 1 },
  { id: "cmxklqth50001ogjcspdtjpx5", name: "Mattia Zaccagni", rating: 6.5, a: 1 },
  {
    create: {
      fullName: "Marko Arnautović",
      displayName: "Marko Arnautović",
      position: "ST",
      team: "Inter Milan",
      nationality: "Austria",
    },
    name: "Marko Arnautović",
    rating: 7.0,
    a: 1,
  },
  { id: "cmw7nog8g0000ogqgn9cwt81w", name: "Rúben Neves", rating: 6.0 },
  { id: "cmxklqthc0002ogjcrz2smmve", name: "Joaquín Piquerez", rating: 5.5 },
  {
    create: {
      fullName: "Murilo",
      displayName: "Murilo",
      position: "CB",
      team: "Palmeiras",
      nationality: "Brazil",
    },
    name: "Murilo",
    rating: 5.5,
  },
  { id: "cmxklqthx0004ogjcohk5xbmp", name: "Jules Koundé", rating: 6.0 },
  { id: "cmvuokg1c0000ogbg2huay413", name: "Vanderson", rating: 6.0 },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 6.0 },
];

logMatch(194, {
  venue: "HOME",
  us: 4,
  them: 2,
  summary: "4-2 Home Win — Drogba 3G MOTM, Tillman debut 1G 1A, Arnautović & Murilo debuts",
  lines,
});
