import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxklczwg0000ogowh78wjoh2", name: "Mykhailo Mudryk", rating: 7.5, g: 1 },
  { id: "cmxj7lnvn0001og1g4525770r", name: "Gustav Isaksen", rating: 7.0, a: 1 },
  { id: "cmxj8id930004ogist827gitp", name: "Yves Bissouma", rating: 6.5 },
  {
    create: {
      fullName: "Wout Weghorst",
      displayName: "Wout Weghorst",
      position: "ST",
      team: "TSG Hoffenheim",
      nationality: "Netherlands",
    },
    name: "Wout Weghorst",
    rating: 6.5,
  },
  { id: "cmxklczxd0001ogowphvwzy7g", name: "Lukáš Hradecký", rating: 6.0 },
  { id: "cmvc3f98x0009og0cg360xgeh", name: "Alessandro Bastoni", rating: 6.0 },
  { id: "cmvnoxeh20003og7o72ov3cay", name: "Dayot Upamecano", rating: 6.0 },
  { id: "cmx2xrocq0000ogrkve5jl80w", name: "Alejandro Balde", rating: 6.0 },
  { id: "cmvhwj5hd0000og9su9ysxjpy", name: "Benjamin Pavard", rating: 6.0 },
  { id: "cmxj8id8h0000ogisda09al1e", name: "Jack Wilshere", rating: 6.0 },
  { id: "cmxj8id9d0006ogishrffoazh", name: "Thiago Almada", rating: 6.0 },
  { id: "cmw7mqnz60004ogbs6rq9aq0u", name: "Martin Ødegaard", rating: 5.5, sub: true },
];

logMatch(192, {
  venue: "HOME",
  us: 1,
  them: 1,
  summary: "1-1 Home Draw — Mudryk 1G, Isaksen 1A, Weghorst debut",
  lines,
});
