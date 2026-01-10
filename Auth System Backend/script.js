const express = require("express");
const app = express();
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

const jwt = require("jsonwebtoken");
const JWT_SECRET = "salbeen098";

const database = [];
const token = null;

app.post("/shoplite/signup", (req, res) => {
  const { username, email, password } = req.body;
  const userTemp = { username, email, password };

  // validating the req coming from frontend
  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required! ",
    });
  }

  //checking if user already exist
  const alreadyExist = database.find((user) => user.email === email);

  if (alreadyExist) {
    return res.status(400).json({
      success: false,
      message: "User Email Already Exists",
    });
  }

  // store the incoming body in the in-memory database and return it
  const user = { username, email, password };
  database.push(user);

  res.json({
    success: true,
    data: userTemp,
  });
});

// route for signin

app.post("/shoplite/signin", (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All field are required",
    });
  }

  // const isUsername = database.find((user) => user.username === username);
  // const isEmail = database.find((user) => user.password === password);
  const user = database.find(
    (u) => u.username === username && u.email === email
  );

  if (!user) {
    res.status(400).json({
      success: false,
      message: "UserName or Email doesnot exists",
    });
  }

  if (user.password !== password) {
    return res.status(400).json({
      success: false,
      message: "Invalid Password",
    });
  }

  token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "2h",
  });

  res.json({
    success: true,
    message: "Login successfull",
    username: user.username,
  });
});

app.get("/shoplite/signup", (req, res) => {
  res.json({
    success: true,
    data: database,
    token: token,
  });
});

app.listen(5000, () => {
  console.log("app is running at http://localhost:5000/shoplite/signup");
});
