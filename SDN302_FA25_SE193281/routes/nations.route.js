var express = require("express");
var router = express.Router();
const nationController = require("../controller/nations.controller");

//getList
router.get("/", nationController.getAllNations);

//getDertail
router.get("/:id", nationController.getNationDetail);

//createNation
router.post("/", nationController.createNation);

//updateNation
router.put("/:id", nationController.updateNation);

//deleteNation
router.delete("/:id", nationController.deleteNation);

module.exports = router;
