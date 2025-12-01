import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import Employee from "../models/Employee.js";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "uploads")); 
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `${unique}${ext}`);
  },
});

const upload = multer({ storage });

router.post("/", upload.single("profileImage"), async (req, res) => {
  try {
    const { firstName, lastName, email, department, position, salary } =
      req.body;

    if (!firstName || !lastName || !email) {
      return res
        .status(400)
        .json({ message: "firstName, lastName and email are required" });
    }

    const employee = new Employee({
      firstName,
      lastName,
      email,
      department,
      position,
      salary,
      profileImage: req.file ? req.file.filename : null,
    });

    const saved = await employee.save();
    return res.status(201).json(saved);
  } catch (err) {
    console.error("Create employee error:", err);
    return res.status(500).json({ message: "Create employee error" });
  }
});

router.get("/search", async (req, res) => {
  try {
    const { department, position } = req.query;

    const filter = {};
    if (department) filter.department = department;
    if (position) filter.position = position;

    const employees = await Employee.find(filter);
    return res.json(employees);
  } catch (err) {
    console.error("Search employees error:", err);
    return res.status(500).json({ message: "Search employees error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();
    return res.json(employees);
  } catch (err) {
    console.error("Get employees error:", err);
    return res.status(500).json({ message: "Get employees error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }
    return res.json(emp);
  } catch (err) {
    console.error("Get employee by id error:", err);
    return res.status(500).json({ message: "Get employee error" });
  }
});

router.put("/:id", upload.single("profileImage"), async (req, res) => {
  try {
    const { firstName, lastName, email, department, position, salary } =
      req.body;

    const updateData = {
      firstName,
      lastName,
      email,
      department,
      position,
      salary,
    };

    if (req.file) {
      updateData.profileImage = req.file.filename;
    }

    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Employee not found" });
    }

    return res.json(updated);
  } catch (err) {
    console.error("Update employee error:", err);
    return res.status(500).json({ message: "Update employee error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Employee not found" });
    }
    return res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    console.error("Delete employee error:", err);
    return res.status(500).json({ message: "Delete employee error" });
  }
});

export default router;
