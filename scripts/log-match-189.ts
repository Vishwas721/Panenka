import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmvdjdcj4000bogx4qpbxgm5l", name: "Wayne Rooney", rating: 7.5, g: 1, a: 1, motm: true },
  { id: "cmxa4zvu90000ogx8lvryg4f6", name: "Jadon Sancho", rating: 7.5, g: 1 },
  { id: "cmw6f5vt50007ogsgz1zdoyqi", name: "Bryan Mbeumo", rating: 7.5, g: 1 },
  { id: "cmx998aea0005ogc4inh3lmmm", name: "Benjamin Šeško", rating: 7.5, a: 2 },
  {
    create: {
      fullName: "Mike Maignan",
      displayName: "Mike Maignan",
      position: "GK",
      team: "AC Milan",
      nationality: "France",
    },
    name: "Mike Maignan",
    rating: 7.0,
  },
  { id: "cmw7mqnzu000aogbsha9sfoci", name: "Mason Mount", rating: 7.0, a: 1 },
  { id: "cmx998aeh0006ogc4hokymh2v", name: "Matheus Cunha", rating: 7.0, g: 1, sub: true },
  { id: "cmx998ady0003ogc42oj3vq5o", name: "Kobbie Mainoo", rating: 6.5 },
  { id: "cmvgfvivr0000og84e80wxxuk", name: "Clément Lenglet", rating: 6.0 },
  { id: "cmx4zn9xq0000og1kwlx8a712", name: "Nehuén Pérez", rating: 6.0 },
  { id: "cmvgfoeee0000ogugecvmrbcj", name: "Noussair Mazraoui", rating: 6.0 },
  { id: "cmw6f5vsh0003ogsg47u0kqs7", name: "Javier Zanetti", rating: 6.0 },
  { id: "cmxa59ib80002ogx0q6hk3zio", name: "Alejandro Garnacho", rating: 5.5, sub: true },
];

logMatch(189, {
  venue: "HOME",
  us: 4,
  them: 0,
  summary: "4-0 Home Win & Clean Sheet — Rooney 1G 1A MOTM, Šeško 2A, Maignan debut CS",
  lines,
});
