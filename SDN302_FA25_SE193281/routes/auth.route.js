var express = require("express");
var router = express.Router();
const authController = require("../controller/auth.controller");

/* API Login  */
router.post("/signin", authController.signIn);

router.get("/login", authController.showLogin);
router.post("/login", authController.login);

module.exports = router;
