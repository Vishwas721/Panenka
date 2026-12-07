import { logMatch } from "./lib/log-match";

// 3-2 Home Win; Lautaro 2G MOTM, de Jong 1G, Vidal 2A
logMatch(179, {
  venue: "HOME",
  us: 3,
  them: 2,
  summary: "3-2 Home Win; Lautaro 2G MOTM, de Jong 1G, Vidal 2A",
  lines: [
    { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro", rating: 7.5, g: 2, motm: true },
    { id: "cmx2xg8h90002ogyg0iz3toxx", name: "de Jong", rating: 7.0, g: 1 },
    { create: { fullName: "Arturo Vidal", displayName: "Vidal", position: "CM", team: "Free Agent", nationality: "Chile" }, name: "Vidal", rating: 6.5, a: 2 },
    { create: { fullName: "Sandesh Jhingan", displayName: "Jhingan", position: "CB", team: "Free Agent", nationality: "India" }, name: "Jhingan", rating: 6.0 },
    { id: "cmx0519ws0001ogv8wimk8qxr", name: "Fort", rating: 6.0 },
    { id: "cmx07ngaq0000og2okd70nbcm", name: "Paquetá", rating: 6.0 },
    { id: "cmx07rslr0000og5cz3g08d3o", name: "Conceição", rating: 6.0 },
    { id: "cmx07ngbh0002og2onkld3ao5", name: "Ribéry", rating: 6.0, sub: true },
    { create: { fullName: "Fermín López", displayName: "Fermín López", position: "CAM", team: "FC Barcelona", nationality: "Spain" }, name: "Fermín", rating: 6.0, sub: true },
    { id: "cmx2xg8gv0001ogyguzywvxx1", name: "de Vrij", rating: 5.5 },
    { id: "cmxanwb2d0000ogkwdj5jo9gp", name: "Guerreiro", rating: 5.5 },
    { id: "cmx50o60c0000ogps2lv4gzgw", name: "García", rating: 5.5 },
    { id: "cmvuzv2jx0000oguk3jwqwe77", name: "Saelemaekers", rating: 5.5 },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
