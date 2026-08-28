var express = require("express");
var router = express.Router();
const foodController = require("../controller/food.controller");
const authMiddleware = require("../middlewares/authMiddleware");
router.use(authMiddleware);

//getList
router.get("/", foodController.getAllfoods);
//add
router.post("/", foodController.createFood);
//delete
router.delete("/:id", foodController.deleteFood);
//update
router.get("/:id", foodController.showUpdateFood);
router.post("/:id", foodController.updateFood);

module.exports = router;
