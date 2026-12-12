import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  { id: "cmxj8id8h0000ogisda09al1e", name: "Jack Wilshere", rating: 7.0, g: 1, a: 1 },
  { id: "cmxj8id990005ogisz6b3lobt", name: "Alexander Isak", rating: 7.0, g: 1 },
  { id: "cmvc3f98x0009og0cg360xgeh", name: "Alessandro Bastoni", rating: 6.0 },
  { id: "cmw7mqnz60004ogbs6rq9aq0u", name: "Martin Ødegaard", rating: 6.0 },
  {
    create: {
      fullName: "Mykhailo Mudryk",
      displayName: "Mykhailo Mudryk",
      position: "LW",
      team: "Chelsea",
      nationality: "Ukraine",
    },
    name: "Mykhailo Mudryk",
    rating: 6.0,
  },
  { id: "cmxj7lnvn0001og1g4525770r", name: "Gustav Isaksen", rating: 6.0 },
  { id: "cmvnoxeh20003og7o72ov3cay", name: "Dayot Upamecano", rating: 6.0 },
  { id: "cmx2xrocq0000ogrkve5jl80w", name: "Alejandro Balde", rating: 6.0 },
  { id: "cmxj8id930004ogist827gitp", name: "Yves Bissouma", rating: 6.0 },
  { id: "cmxj8id8u0002ogisucj61t8h", name: "Rahul Bheke", rating: 5.5, sub: true },
  { id: "cmxj8id8z0003ogisj20twma6", name: "Mario Pašalić", rating: 5.5, sub: true },
  { id: "cmxj8id8p0001ogiswuflftj8", name: "Evanilson", rating: 5.5, sub: true },
  {
    create: {
      fullName: "Lukáš Hradecký",
      displayName: "Lukáš Hradecký",
      position: "GK",
      team: "Bayer Leverkusen",
      nationality: "Finland",
    },
    name: "Lukáš Hradecký",
    rating: 5.0,
  },
  { id: "cmvhwj5hd0000og9su9ysxjpy", name: "Benjamin Pavard", rating: 5.0 },
];

logMatch(191, {
  venue: "HOME",
  us: 2,
  them: 4,
  summary: "2-4 Home Loss — Wilshere 1G 1A, Isak 1G, Mudryk & Hradecký debuts",
  lines,
});
