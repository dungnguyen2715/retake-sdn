const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/users");
const Food = require("../models/foods");
const Nation = require("../models/nations");

exports.signIn = async (req, res) => {
  try {
    const { name, key } = req.body;
    const jwtSecret = process.env.JWT_SECRET;
    const findAcc = await User.findOne({ name });
    if (!findAcc) {
      return res.status(400).json("Name not found!");
    }
    const isMatch = await bcrypt.compare(key, findAcc.key);
    if (!isMatch) {
      return res.status(400).json({ messeage: "Invalid credentials" });
    }
    const accessToken = jwt.sign(
      {
        userId: findAcc._id,
        name: findAcc.name,
      },
      jwtSecret,
      { expiresIn: "1h" },
    );
    res.json({ success: true, accessToken });
  } catch (error) {
    res.status(500).json({ messeage: error.messeage });
  }
};

exports.showLogin = async (req, res) => {
  res.render("auth/login", {
    title: "Login",
    error: null,
    success: null,
  });
};

exports.login = async (req, res) => {
  try {
    const { name, key } = req.body;

    const user = await User.findOne({ name });
    if (!user) {
      return res.render("auth/login", {
        title: "Login",
        error: "User not found",
        success: null,
      });
    }

    const isPasswordValid = await bcrypt.compare(key, user.key);

    if (!isPasswordValid) {
      return res.render("auth/login", {
        title: "Login",
        error: "Invalid password",
        success: null,
      });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    // Set token in cookie
    res.cookie("token", token, { httpOnly: true, maxAge: 3600000 }); // 1 hour

    // Redirect to home page after successful login
    res.redirect("/page/foods");
  } catch (error) {
    res.render("auth/login", {
      title: "Login",
      error: error.message,
      success: null,
    });
  }
};
