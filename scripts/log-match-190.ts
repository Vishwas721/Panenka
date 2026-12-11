import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmx998aeh0006ogc4hokymh2v", name: "Matheus Cunha", rating: 7.5, g: 2, motm: true },
  { id: "cmxa3wmjo0000ogl07o59qetr", name: "Rasmus Højlund", rating: 7.0, a: 1 },
  { id: "cmwj3vmzd0000oggw8a1as3dv", name: "Amad Diallo", rating: 6.5 },
  { id: "cmxj8pozp0000ogpof4eqqdum", name: "Mike Maignan", rating: 6.0 },
  { id: "cmxbuokfk0000oghoqer2kprj", name: "Harry Maguire", rating: 6.0 },
  { id: "cmvgfvivr0000og84e80wxxuk", name: "Clément Lenglet", rating: 6.0 },
  { id: "cmw6f5vsh0003ogsg47u0kqs7", name: "Javier Zanetti", rating: 6.0 },
  { id: "cmvc3f97t0000og0c3fqyqwm3", name: "Scott McTominay", rating: 6.0 },
  { id: "cmvdjdcj4000bogx4qpbxgm5l", name: "Wayne Rooney", rating: 6.0 },
  { id: "cmvuzv2jx0000oguk3jwqwe77", name: "Alexis Saelemaekers", rating: 6.0 },
  { id: "cmxa59ib80002ogx0q6hk3zio", name: "Alejandro Garnacho", rating: 6.0, sub: true },
  { id: "cmx0519ws0001ogv8wimk8qxr", name: "Héctor Fort", rating: 5.5 },
  { id: "cmw6f5vt50007ogsgz1zdoyqi", name: "Bryan Mbeumo", rating: 5.5, sub: true },
];

logMatch(190, {
  venue: "AWAY",
  us: 2,
  them: 0,
  summary: "0-2 Away Win & Clean Sheet — Matheus Cunha 2G MOTM, Højlund 1A",
  lines,
});
