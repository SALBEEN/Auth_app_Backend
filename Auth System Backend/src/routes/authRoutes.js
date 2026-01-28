import express from "express";
import { signup, signin, getUsers } from "../controller/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.get("/signup", getUsers);

export default router;
