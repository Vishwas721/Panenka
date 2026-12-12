import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmwgho7t30000ogo4jkyjah7y", name: "Didier Drogba", rating: 7.5, g: 2 },
  { id: "cmx998ady0003ogc42oj3vq5o", name: "Kobbie Mainoo", rating: 6.5, a: 1 },
  { id: "cmx998aea0005ogc4inh3lmmm", name: "Benjamin Šeško", rating: 6.5, a: 1 },
  { id: "cmxklrkcg0002ogf8iyxgwlqx", name: "Murilo", rating: 6.0 },
  { id: "cmxklqthp0003ogjcfg47td04", name: "Claude Makélélé", rating: 6.0 },
  { id: "cmxkls9q60000ogowh2888i67", name: "Jeremie Frimpong", rating: 6.0 },
  { id: "cmvuokg1c0000ogbg2huay413", name: "Vanderson", rating: 5.5 },
  { id: "cmxklqtgw0000ogjc6jc4vrj5", name: "Erling Haaland", rating: 5.5, sub: true },
  { id: "cmxklrkc60001ogf8akp4wxy3", name: "Marko Arnautović", rating: 5.5, sub: true },
  { id: "cmwmba3ec0002ogfo3vfo6wrb", name: "Jhon Jhon", rating: 5.5, sub: true },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.0 },
  { id: "cmw6fb2ph0000ogo44nls31pi", name: "Davinson Sánchez", rating: 5.0 },
  { id: "cmxklqthc0002ogjcrz2smmve", name: "Joaquín Piquerez", rating: 5.0 },
  { id: "cmxklqth50001ogjcspdtjpx5", name: "Mattia Zaccagni", rating: 5.0 },
];

logMatch(197, {
  venue: "AWAY",
  us: 2,
  them: 3,
  summary: "3-2 Away Loss — Drogba 2G, Mainoo & Šeško 1A each",
  lines,
});
