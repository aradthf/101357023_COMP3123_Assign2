import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

const createToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET || "devsecret", {
    expiresIn: "1d",
  });

router.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ email, password });
    const token = createToken(user._id);
    return res.status(201).json({ token });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({
      message: "Signup error",
      error: err.message,
    });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = createToken(user._id);
    return res.json({ token });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({
      message: "Login error",
      error: err.message,
    });
  }
});

export default router;
