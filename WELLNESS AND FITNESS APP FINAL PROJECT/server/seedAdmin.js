import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./models/User.js"; 
dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(err));

async function createAdmin() {
  const password = "admin123";
  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = new User({
    userName: "admin",
    email: "admin@example.com",
    password: hashedPassword,
  role: "admin",  
    isPaid: true
  });

  await admin.save();
  console.log("Admin created in MongoDB");
  mongoose.disconnect();
}

createAdmin();