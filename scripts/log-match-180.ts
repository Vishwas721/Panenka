import { logMatch } from "./lib/log-match";

// 4-3 Away Loss; Ribéry 2G, Lautaro 1G, Payet 3A; Opponent MOTM; Debuts: Randal Kolo Muani, Théo Hernández
logMatch(180, {
  venue: "AWAY",
  us: 3,
  them: 4,
  summary:
    "4-3 Away Loss; Franck Ribéry 2G, Lautaro Martínez 1G, Dimitri Payet 3A; Opponent MOTM; Debuts: Randal Kolo Muani, Théo Hernández",
  lines: [
    { id: "cmx07ngbh0002og2onkld3ao5", name: "Ribéry", rating: 7.5, g: 2 },
    { id: "cmx06lxxz0000ogj0ei1dc48a", name: "Lautaro", rating: 7.5, g: 1 },
    { id: "cmwvu7krn0008og0gbtjw7nax", name: "Payet", rating: 7.0, a: 3 },
    { id: "cmx2xg8h90002ogyg0iz3toxx", name: "de Jong", rating: 6.5 },
    { id: "cmvnnxno50000ogq4tbb0czym", name: "de Ligt", rating: 6.0 },
    { id: "cmx07ngaq0000og2okd70nbcm", name: "Paquetá", rating: 6.0, sub: true },
    { id: "cmx07rslr0000og5cz3g08d3o", name: "Conceição", rating: 6.0 },
    { id: "cmxd0yhi60000ogl4pne08dco", name: "Jhingan", rating: 6.0 },
    { id: "cmx2xg8gv0001ogyguzywvxx1", name: "de Vrij", rating: 5.5 },
    { id: "cmvuzv2jx0000oguk3jwqwe77", name: "Saelemaekers", rating: 5.5, sub: true },
    { id: "cmx2xg8g80000ogyggjwbqsbd", name: "Nagaishi", rating: 5.0 },
    { id: "cmx0519ws0001ogv8wimk8qxr", name: "Fort", rating: 5.0 },
    { id: "cmxd0yhih0001ogl42xwu0vhr", name: "Fermín López", rating: 5.0, sub: true },
    {
      create: {
        fullName: "Randal Kolo Muani",
        displayName: "Kolo Muani",
        position: "ST",
        team: "Paris Saint-Germain",
        nationality: "France",
      },
      name: "Kolo Muani",
      rating: 5.0,
      sub: true,
    },
    {
      create: {
        fullName: "Théo Hernández",
        displayName: "Theo Hernández",
        position: "LB",
        team: "AC Milan",
        nationality: "France",
      },
      name: "Théo Hernández",
      rating: 4.5,
    },
  ],
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
