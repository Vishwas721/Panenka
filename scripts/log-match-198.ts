import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxkls9q60000ogowh2888i67", name: "Jeremie Frimpong", rating: 6.5, a: 1 },
  { id: "cmxklqtgw0000ogjc6jc4vrj5", name: "Erling Haaland", rating: 6.5, g: 1 },
  { id: "cmxklrkcg0002ogf8iyxgwlqx", name: "Murilo", rating: 6.0 },
  { id: "cmxklqtic0007ogjcigng8qd1", name: "Daniele Rugani", rating: 6.0 },
  { id: "cmxklqthp0003ogjcfg47td04", name: "Claude Makélélé", rating: 6.0 },
  { id: "cmx998ady0003ogc42oj3vq5o", name: "Kobbie Mainoo", rating: 6.0 },
  { id: "cmwgho7t30000ogo4jkyjah7y", name: "Didier Drogba", rating: 5.5 },
  { id: "cmwmba3ec0002ogfo3vfo6wrb", name: "Jhon Jhon", rating: 5.5, sub: true },
  { id: "cmxklqti10005ogjcc5jn45yi", name: "William Saliba", rating: 5.5 },
  { id: "cmxklrkc60001ogf8akp4wxy3", name: "Marko Arnautović", rating: 5.5, sub: true },
  { id: "cmvdjdciy0009ogx4a26yaj2u", name: "David Raya", rating: 5.0 },
  { id: "cmxklqthc0002ogjcrz2smmve", name: "Joaquín Piquerez", rating: 5.0 },
  { id: "cmxklqth50001ogjcspdtjpx5", name: "Mattia Zaccagni", rating: 5.0 },
  { id: "cmxklqti50006ogjc2jsg9rpe", name: "Adam Marušić", rating: 4.5 },
];

logMatch(198, {
  venue: "HOME",
  us: 1,
  them: 5,
  summary: "1-5 Home Loss — Haaland 1G, Frimpong 1A",
  lines,
});
