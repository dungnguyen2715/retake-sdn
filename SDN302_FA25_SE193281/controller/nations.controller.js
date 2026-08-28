const db = require("../models");

module.exports = {
  getAllNations: async (req, res) => {
    try {
      const nations = await db.Nation.find();
      res.status(200).json(nations);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getNationDetail: async (req, res) => {
    try {
      const nation = await db.Nation.findById(req.params.id);
      if (!nation) {
        return res.status(404).json({ message: "Nation not found" });
      }
      res.status(200).json(nation);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  createNation: async (req, res) => {
    try {
      const nation = await db.Nation.create(req.body);

      res.status(201).json(nation);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
  updateNation: async (req, res) => {
    try {
      const nation = await db.Nation.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        },
      );
      if (!nation) {
        res.status(404).json({ message: "Nation not found" });
      }
      res.status(200).json(nation);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteNation: async (req, res) => {
    try {
      const isUsedNation = await db.Food.findOne({ nation: req.params.id });
      if (isUsedNation) {
        return res.status(400).json({
          message: "Cannot delete nation because it has associated foods",
        });
      }
      const nation = await db.Nation.findByIdAndDelete(req.params.id);
      if (!nation) {
        return res.status(404).json({ message: "Nation not found" });
      }

      res.status(200).json({ message: "Nation deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};
