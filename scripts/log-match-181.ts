import { logMatch } from "./lib/log-match";

// 3-1 Away Loss; Raphaël Guerreiro 1G, Alexis Saelemaekers 1A; Opponent MOTM
logMatch(181, {
  venue: "AWAY",
  us: 1,
  them: 3,
  summary:
    "3-1 Away Loss; Raphaël Guerreiro 1G, Alexis Saelemaekers 1A; Opponent MOTM",
  lines: [
    { id: "cmxanwb2d0000ogkwdj5jo9gp", name: "Guerreiro", rating: 6.5, g: 1 },
    { id: "cmvuzv2jx0000oguk3jwqwe77", name: "Saelemaekers", rating: 6.5, a: 1 },
    { id: "cmvnnxno50000ogq4tbb0czym", name: "de Ligt", rating: 6.0 },
    { id: "cmx2xg8h90002ogyg0iz3toxx", name: "de Jong", rating: 6.0 },
    { id: "cmx07rslr0000og5cz3g08d3o", name: "Conceição", rating: 6.0 },
    { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro", rating: 6.0 },
    { id: "cmxj6xr950000ogfg7b2imum7", name: "Kolo Muani", rating: 6.0, sub: true },
    { id: "cmxd0yhih0001ogl42xwu0vhr", name: "Fermín López", rating: 5.5 },
    { id: "cmx07ngbh0002og2onkld3ao5", name: "Ribéry", rating: 5.5 },
    { id: "cmx2xg8g80000ogyggjwbqsbd", name: "Nagaishi", rating: 5.0 },
    { id: "cmvkz8uwe0000ogyoxjdo0lsm", name: "Semih Güler", rating: 5.0 },
    { id: "cmwabm9xz0005og9gm8ta4rdy", name: "Pedro Porro", rating: 5.0 },
    { id: "cmx2xg8hq0003ogyg0wt8fox1", name: "Kuluševski", rating: 5.0, sub: true },
    { id: "cmx07ngaq0000og2okd70nbcm", name: "Paquetá", rating: 5.0, sub: true },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
