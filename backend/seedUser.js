import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./src/models/User.js";

dotenv.config();

const run = async () => {
  try {
    // 1. Connect to DB
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to DB");

    // 2. Your User Data (REPLACE THESE VALUES)
    const userData = {
      clerkId: "user_37b6ZN8HjWxhuWoEdmpI6WhW0mP", // <--- PASTE YOUR CLERK ID HERE
      email: "ayushmaan.ug22.cs@nitp.ac.in",
      name: "Ayushmaan Tiwari",
      profileImage: "https://www.gravatar.com/avatar/?d=mp",
    };

    // 3. Create User
    const user = await User.create(userData);
    console.log("User created successfully:", user);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

run();