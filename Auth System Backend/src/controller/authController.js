import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { database } from "../models/User.js";

const JWT_SECRET = "salbeen098";

// SIGNUP
export const signup = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required!",
    });
  }

  const alreadyExist = database.find((u) => u.email === email);
  if (alreadyExist) {
    return res.status(400).json({
      success: false,
      message: "User Email Already Exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = { username, email, hashedPassword };
  database.push(user);

  const token = jwt.sign({ email }, JWT_SECRET, {
    expiresIn: "1d",
  });

  res.json({
    success: true,
    data: { username, email },
    token,
  });
};

// SIGNIN
export const signin = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const user = database.find(
    (u) => u.username === username && u.email === email,
  );

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not found",
    });
  }

  const isMatch = await bcrypt.compare(password, user.hashedPassword);
  if (!isMatch) {
    return res.status(400).json({
      success: false,
      message: "Invalid Password",
    });
  }

  const token = jwt.sign({ email }, JWT_SECRET, {
    expiresIn: "1d",
  });

  res.json({
    success: true,
    message: "Login successful",
    username,
    token,
  });
};

// GET USERS
export const getUsers = (req, res) => {
  res.json({
    success: true,
    data: database, 
  });
};
