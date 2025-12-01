import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import multer from "multer";
import Employee from "./models/Employee.js";
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
console.log(" CORS middleware loaded!");

app.use(express.json());
console.log(" JSON middleware loaded!");

app.use("/uploads", express.static("uploads"));
console.log(" Static files middleware loaded!");

app.use("/api/auth", authRoutes);
console.log(" Auth routes loaded!");

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/employees", employeeRoutes);


const employeeRouter = express.Router();

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization; 
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"))
});
const upload = multer({ storage });

employeeRouter.post("/", protect, upload.single("profilePic"), async (req, res) => {
  try {
    const { firstName, lastName, email, department, position } = req.body;

    if (!firstName || !lastName || !email) {
      return res
        .status(400)
        .json({ message: "First name, last name and email are required" });
    }

    const profilePic = req.file ? `/uploads/${req.file.filename}` : null;

    const emp = await Employee.create({
      firstName,
      lastName,
      email,
      department,
      position,
      profilePic
    });

    res.status(201).json(emp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Create employee error" });
  }
});

employeeRouter.get("/", protect, async (req, res) => {
  const emps = await Employee.find();
  res.json(emps);
});

employeeRouter.get("/:id", protect, async (req, res) => {
  const emp = await Employee.findById(req.params.id);
  if (!emp) return res.status(404).json({ message: "Employee not found" });
  res.json(emp);
});

employeeRouter.put("/:id", protect, upload.single("profilePic"), async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) updateData.profilePic = `/uploads/${req.file.filename}`;

    const emp = await Employee.findByIdAndUpdate(req.params.id, updateData, {
      new: true
    });

    if (!emp) return res.status(404).json({ message: "Employee not found" });

    res.json(emp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update employee error" });
  }
});

employeeRouter.delete("/:id", protect, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

employeeRouter.get("/search/by", protect, async (req, res) => {
  const { department, position } = req.query;
  const query = {};
  if (department) query.department = department;
  if (position) query.position = position;

  const emps = await Employee.find(query);
  res.json(emps);
});





console.log("📢 authRoutes:", authRoutes);



app.use("/api/auth", authRoutes);
console.log(" Auth routes loaded!");



const PORT = process.env.PORT || 5000;

console.log("MONGO_URI from env:", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" MongoDB connected!");
    app.listen(PORT, () =>
      console.log(` Server running on port ${PORT}`)
    );
  })
  .catch((err) => console.error("Mongo error:", err));
