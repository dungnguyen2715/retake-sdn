const mongoose = require("mongoose");
const User = require("./users");
const Nation = require("./nations");
const Food = require("./foods");

const db = {};

db.User = User;
db.Nation = Nation;
db.Food = Food;

module.exports = db;
