const mongoose = require("mongoose");

const nationSchema = new mongoose.Schema(
  {
    nationName: {
      type: String,
      require: true,
      unique: true,
    },
    continent: { type: String, require: true },
  },
  { timestamps: true },
);

const Nation = mongoose.model("Nation", nationSchema);
module.exports = Nation;
