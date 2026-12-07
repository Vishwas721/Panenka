import { logMatch } from "./lib/log-match";

// 2-1 Home Win; Vinícius 1G MOTM, McTominay 1G off the bench
logMatch(176, {
  venue: "HOME",
  us: 2,
  them: 1,
  summary: "2-1 Home Win; Vinícius 1G MOTM, McTominay 1G off the bench",
  lines: [
    { id: "cmx07ngb50001og2ok8w63nkg", name: "Vinícius", rating: 7.0, g: 1, motm: true },
    { id: "cmvc3f97t0000og0c3fqyqwm3", name: "McTominay", rating: 7.0, g: 1, sub: true },
    { id: "cmx50o60c0000ogps2lv4gzgw", name: "García", rating: 6.0 },
    { id: "cmxanwb2d0000ogkwdj5jo9gp", name: "Guerreiro", rating: 6.0 },
    { id: "cmx0519ws0001ogv8wimk8qxr", name: "Fort", rating: 6.0 },
    { id: "cmx2xg8h90002ogyg0iz3toxx", name: "de Jong", rating: 6.0 },
    { id: "cmx2xrod90001ogrkkfdwzmui", name: "Alan Patrick", rating: 6.0 },
    { id: "cmx07ngbh0002og2onkld3ao5", name: "Ribéry", rating: 6.0 },
    { id: "cmx07rslr0000og5cz3g08d3o", name: "Conceição", rating: 6.0 },
    { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro", rating: 5.5 },
    { id: "cmw7mqnxw0000ogbsu4zr1l69", name: "Rahimi", rating: 5.5, sub: true },
    { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Kuluševski", rating: 5.0, sub: true },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
