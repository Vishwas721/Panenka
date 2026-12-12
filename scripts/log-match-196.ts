import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmwgho7t30000ogo4jkyjah7y", name: "Didier Drogba", rating: 8.5, g: 3, motm: true },
  { id: "cmxklqti10005ogjcc5jn45yi", name: "William Saliba", rating: 6.5, a: 1 },
  { id: "cmxklqth50001ogjcspdtjpx5", name: "Mattia Zaccagni", rating: 6.5, a: 1 },
  { id: "cmxklqtik0008ogjcm69pl34l", name: "Luis Alberto", rating: 6.5, a: 1 },
  { id: "cmxklqthp0003ogjcfg47td04", name: "Claude Makélélé", rating: 6.0 },
  { id: "cmxkls9q60000ogowh2888i67", name: "Jeremie Frimpong", rating: 6.0 },
  { id: "cmxklrkcg0002ogf8iyxgwlqx", name: "Murilo", rating: 5.5 },
  { id: "cmxklqtgw0000ogjc6jc4vrj5", name: "Erling Haaland", rating: 5.5 },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.0 },
  { id: "cmxklqthc0002ogjcrz2smmve", name: "Joaquín Piquerez", rating: 5.0 },
  { id: "cmxklqthx0004ogjcohk5xbmp", name: "Jules Koundé", rating: 5.0 },
];

logMatch(196, {
  venue: "AWAY",
  us: 4,
  them: 1,
  summary: "1-4 Away Win — Drogba 3G MOTM (+1 OG), Saliba/Zaccagni/Luis Alberto 1A each",
  lines,
});
