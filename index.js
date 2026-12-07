import express from "express";
import { MENU } from "./menu.js";

const app = express();
const PORT = 4000;
app.get("/menu", (req, res) => {
  res.json(MENU);
});
app.get("/count", (req, res) => {
  const count = { count: MENU.length };
  res.json(count);
});
app.get("/random", (req, res) => {
  const random = Math.floor(Math.random() * MENU.length);
  res.json(MENU[random]);
});
app.get("/names", (req, res) => {
  const names = MENU.filter((menu) => menu.name);
  res.json(names);
});
app.get("/drinks", (req, res) => {
  const drinks = MENU.filter((menu) => menu.type === "drink");
  res.json(drinks);
});
app.get("/cheap", (req, res) => {
  const cheap = MENU.filter((menu) => menu.price <= 5000);
  res.json(cheap);
});
app.get("/popular", (req, res) => {
  const popular = MENU.filter((menu) => menu.popular === true);
  res.json(popular);
});
app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
