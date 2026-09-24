import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "../models/User";

// Load environment variables from .env.local first, then fallback to .env
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

async function seedSuperAdmin() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Error: MONGODB_URI is not set in environment variables.");
    process.exit(1);
  }

  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;

  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(uri);
    console.log("Connected successfully.");

    // Check if any super_admin already exists
    const existingSuperAdmin = await User.findOne({ role: "super_admin" });

    if (existingSuperAdmin) {
      console.log("Super admin already exists, skipping.");
      await mongoose.disconnect();
      process.exit(0);
    }

    if (!email || !password) {
      console.error(
        "Error: SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set to create the initial super admin.",
      );
      await mongoose.disconnect();
      process.exit(1);
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    await User.create({
      name: "Super Admin",
      email: email.toLowerCase().trim(),
      passwordHash,
      role: "super_admin",
      tokenVersion: 0,
    });

    console.log(`Success: Super admin user (${email}) created successfully.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error during super admin seeding:", error);
    try {
      await mongoose.disconnect();
    } catch {
      // Ignore disconnect errors
    }
    process.exit(1);
  }
}

seedSuperAdmin();
