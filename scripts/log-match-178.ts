import { logMatch } from "./lib/log-match";

// 1-7 Home Loss; Rahimi 1G, Guerreiro 1A; opponent MOTM
logMatch(178, {
  venue: "HOME",
  us: 1,
  them: 7,
  summary: "1-7 Home Loss; Rahimi 1G, Guerreiro 1A; opponent MOTM",
  lines: [
    { id: "cmw7mqnxw0000ogbsu4zr1l69", name: "Rahimi", rating: 6.5, g: 1 },
    { id: "cmx2xg8gv0001ogyguzywvxx1", name: "de Vrij", rating: 6.0 },
    { id: "cmvc3f97t0000og0c3fqyqwm3", name: "McTominay", rating: 6.0 },
    { id: "cmx50o60c0000ogps2lv4gzgw", name: "García", rating: 5.5 },
    { id: "cmxanwb2d0000ogkwdj5jo9gp", name: "Guerreiro", rating: 5.5, a: 1 },
    { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro", rating: 5.5, sub: true },
    { id: "cmx2xrod90001ogrkkfdwzmui", name: "Alan Patrick", rating: 5.5 },
    { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Kuluševski", rating: 5.5, sub: true },
    { id: "cmx07ngbh0002og2onkld3ao5", name: "Ribéry", rating: 5.0 },
    { id: "cmwvu7krn0008og0gbtjw7nax", name: "Payet", rating: 5.0, sub: true },
    { id: "cmx07rslr0000og5cz3g08d3o", name: "Conceição", rating: 5.0 },
    { id: "cmvnoxeh20003og7o72ov3cay", name: "Upamecano", rating: 4.5 },
    { id: "cmvnp4flt0002oguguw6sz34l", name: "Luis Henrique", rating: 4.5 },
    { id: "cmx07ngb50001og2ok8w63nkg", name: "Vinícius", rating: 4.5 },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
