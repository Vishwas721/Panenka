import { logMatch, type Line } from "./lib/log-match";

const lines: Line[] = [
  {
    create: {
      fullName: "Jack Wilshere",
      displayName: "Jack Wilshere",
      position: "CM",
      team: "Arsenal",
      nationality: "England",
    },
    name: "Jack Wilshere",
    rating: 6.5,
    a: 1,
  },
  {
    create: {
      fullName: "Evanilson",
      displayName: "Evanilson",
      position: "ST",
      team: "FC Porto",
      nationality: "Brazil",
    },
    name: "Evanilson",
    rating: 6.5,
    g: 1,
  },
  {
    create: {
      fullName: "Rahul Bheke",
      displayName: "Rahul Bheke",
      position: "RB",
      team: "Bengaluru FC",
      nationality: "India",
    },
    name: "Rahul Bheke",
    rating: 6.0,
  },
  { id: "cmxj7lnvn0001og1g4525770r", name: "Gustav Isaksen", rating: 6.0 },
  { id: "cmvnoxeh20003og7o72ov3cay", name: "Dayot Upamecano", rating: 6.0 },
  {
    create: {
      fullName: "Mario Pašalić",
      displayName: "Mario Pašalić",
      position: "CM",
      team: "Atalanta",
      nationality: "Croatia",
    },
    name: "Mario Pašalić",
    rating: 6.0,
    sub: true,
  },
  { id: "cmx2xrocq0000ogrkve5jl80w", name: "Alejandro Balde", rating: 6.0 },
  { id: "cmvhwj5hd0000og9su9ysxjpy", name: "Benjamin Pavard", rating: 6.0 },
  {
    create: {
      fullName: "Yves Bissouma",
      displayName: "Yves Bissouma",
      position: "CDM",
      team: "Tottenham Hotspur",
      nationality: "Mali",
    },
    name: "Yves Bissouma",
    rating: 6.0,
  },
  { id: "cmvc3f98x0009og0cg360xgeh", name: "Alessandro Bastoni", rating: 5.5 },
  {
    create: {
      fullName: "Alexander Isak",
      displayName: "Alexander Isak",
      position: "ST",
      team: "Newcastle United",
      nationality: "Sweden",
    },
    name: "Alexander Isak",
    rating: 5.5,
    sub: true,
  },
  { id: "cmw7mqnz60004ogbs6rq9aq0u", name: "Martin Ødegaard", rating: 5.5, sub: true },
  {
    create: {
      fullName: "Thiago Almada",
      displayName: "Thiago Almada",
      position: "CAM",
      team: "Lyon",
      nationality: "Argentina",
    },
    name: "Thiago Almada",
    rating: 5.0,
  },
  {
    create: {
      fullName: "Jordan Ayew",
      displayName: "Jordan Ayew",
      position: "RW",
      team: "Leicester City",
      nationality: "Ghana",
    },
    name: "Jordan Ayew",
    rating: 5.0,
    sub: true,
  },
  {
    create: {
      fullName: "Radosław Majecki",
      displayName: "Radosław Majecki",
      position: "GK",
      team: "AS Monaco",
      nationality: "Poland",
    },
    name: "Radosław Majecki",
    rating: 4.5,
  },
];

logMatch(188, {
  venue: "HOME",
  us: 1,
  them: 4,
  summary: "1-4 Home Loss — Evanilson debut 1G, Wilshere debut 1A (9 debuts)",
  lines,
});
