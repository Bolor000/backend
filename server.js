import express from "express";
import mongoose from "mongoose";
import { userModel } from "./schema/user.schema.js";

const port = 8080;
const app = express();
app.use(express.json());

const connectToMongoDB = async () => {
  await mongoose.connect(
    "mongodb+srv://Bolormaa:Bolor0924@cluster0.6piodys.mongodb.net/"
  );
};

connectToMongoDB();

app.get("/user", async (req, res) => {
  const user = await userModel.find();
  res.json(user);
});

app.post("/user/create", async (req, res) => {
  const body = req.body;
  const { firstName, lastName, birthDate, email } = body;
  const newUser = await userModel.create({
    firstName: firstName,
    lastName: lastName,
    birthDate: birthDate,
    email: email,
  });
  res.json({ newUser });
});

app.post("/sign-up", async (req, res) => {
  try {
    const { firstName, lastName, birthDate, email } = req.body;
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const newUser = await userModel.create({firstName, lastName, birthDate, email,});

    res.status(201).json({ message: "Sign up successful", user: newUser });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


app.listen(port, () => {
  console.log("running" + port);
});
