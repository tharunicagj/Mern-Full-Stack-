import express from "express";

import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent
} from "../controller/studentController.js";

const router = express.Router();

// Student registration
router.post("/register", registerStudent);

// Student login
router.post("/login", loginStudent);

// Student CRUD operations
router.post("/", addStudent);
router.get("/", getStudents);
router.get("/:id", getStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;