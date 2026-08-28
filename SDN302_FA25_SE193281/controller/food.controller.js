const db = require("../models");

module.exports = {
  //list food
  getAllfoods: async (req, res) => {
    try {
      const foods = await db.Food.find().populate("nation");
      const nations = await db.Nation.find();
      console.log(foods);

      res.render("pages/food", {
        foods: foods,
        nations: nations,
        error: req.query.error || null,
        success: req.query.success || null,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  //detail food

  getFoodDetail: async (req, res) => {
    try {
      const food = await db.Food.findById(req.params.id);
      if (!food) {
        return res.status(404).json({ message: "Food not found" });
      }
      res.status(200).json(food);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  //create food API
  createFood: async (req, res) => {
    try {
      const food = new db.Food(req.body);
      await food.save();
      res.redirect("/page/foods?success=Food added successfully");
    } catch (error) {
      // res.status(400).json({ message: error.message });
      res.redirect("/page/foods?error=Food name already exists");
    }
  },

  //delete food
  deleteFood: async (req, res) => {
    try {
      const food = await db.Food.findByIdAndDelete(req.params.id);
      if (!food) {
        return res.status(404).json({ message: "Food not found" });
      }
      res.redirect("/page/foods?success=Food deleted successfully");
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  //update food
  showUpdateFood: async (req, res) => {
    try {
      const food = await db.Food.findById(req.params.id);
      const nations = await db.Nation.find();
      res.render("pages/edit-food", {
        food: food,
        nations: nations,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  updateFood: async (req, res) => {
    try {
      const food = await db.Food.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      if (!food) {
        return res.status(404).json({ message: "Food not found" });
      }
      res.redirect("/page/foods?success=Food updated successfully");
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};
