import { logMatch } from "./lib/log-match";

// 1-5 Home Loss; Conceição 1G, Lautaro 1A; opponent MOTM
logMatch(175, {
  venue: "HOME",
  us: 1,
  them: 5,
  summary: "1-5 Home Loss; Conceição 1G, Lautaro 1A; opponent MOTM",
  lines: [
    { id: "cmx07rslr0000og5cz3g08d3o", name: "Conceição", rating: 7.0, g: 1 },
    { id: "cmvc3f97t0000og0c3fqyqwm3", name: "McTominay", rating: 6.0 },
    { id: "cmx07ngbh0002og2onkld3ao5", name: "Ribéry", rating: 5.5 },
    { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro", rating: 5.5, a: 1 },
    { id: "cmvnp4flt0002oguguw6sz34l", name: "Luis Henrique", rating: 5.5, sub: true },
    { id: "cmx07ngb50001og2ok8w63nkg", name: "Vinícius", rating: 5.5, sub: true },
    { id: "cmx50o60c0000ogps2lv4gzgw", name: "García", rating: 5.0 },
    { id: "cmx2xg8gv0001ogyguzywvxx1", name: "de Vrij", rating: 5.0 },
    { id: "cmw51ol6e0000ogagrxhr992y", name: "Colwill", rating: 5.0 },
    { id: "cmxanwb2d0000ogkwdj5jo9gp", name: "Guerreiro", rating: 5.0 },
    { id: "cmw7mqnxw0000ogbsu4zr1l69", name: "Rahimi", rating: 5.0 },
    { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Kuluševski", rating: 5.0, sub: true },
    { id: "cmx4zn9xq0000og1kwlx8a712", name: "Nehuén Pérez", rating: 4.5 },
    { id: "cmwgh3iu70005ogw8fyc20uwl", name: "Havertz", rating: 4.5 },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
