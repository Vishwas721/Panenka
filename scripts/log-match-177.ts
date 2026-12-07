import { logMatch } from "./lib/log-match";

// 3-4 Away Win; Vinícius 2G MOTM, Alan Patrick 1G, Payet 1G, Guerreiro 1A
logMatch(177, {
  venue: "AWAY",
  us: 4,
  them: 3,
  summary: "3-4 Away Win; Vinícius 2G MOTM, Alan Patrick 1G, Payet 1G, Guerreiro 1A",
  lines: [
    { id: "cmx07ngb50001og2ok8w63nkg", name: "Vinícius", rating: 7.0, g: 2, motm: true },
    { id: "cmx2xrod90001ogrkkfdwzmui", name: "Alan Patrick", rating: 6.5, g: 1 },
    { id: "cmwvu7krn0008og0gbtjw7nax", name: "Payet", rating: 6.5, g: 1 },
    { id: "cmx0519ws0001ogv8wimk8qxr", name: "Fort", rating: 6.0 },
    { id: "cmxanwb2d0000ogkwdj5jo9gp", name: "Guerreiro", rating: 5.5, a: 1 },
    { id: "cmx50o60c0000ogps2lv4gzgw", name: "García", rating: 5.0 },
    { id: "cmx2xg8h90002ogyg0iz3toxx", name: "de Jong", rating: 5.0 },
    { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro", rating: 5.0 },
    { id: "cmvc3f97t0000og0c3fqyqwm3", name: "McTominay", rating: 5.0, sub: true },
    { create: { fullName: "Arturo Vidal", displayName: "Vidal", position: "CM", team: "Free Agent", nationality: "Chile" }, name: "Vidal", rating: 5.0, sub: true },
    { id: "cmx07ngbh0002og2onkld3ao5", name: "Ribéry", rating: 5.0, sub: true },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
