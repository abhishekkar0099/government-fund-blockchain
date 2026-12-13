const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected");

        const username = "Abhi";
        const password = "abhi123";

        const existingUser = await User.findOne({
            username
        });

        if (existingUser) {
            console.log("Username already exists");
            await mongoose.connection.close();
            return;
        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        const admin = await User.create({
            username: username,
            password: hashedPassword,
            role: "ADMIN"
        });

        console.log("Admin created successfully");
        console.log("Username:", admin.username);
        console.log("Role:", admin.role);

        await mongoose.connection.close();

    } catch (error) {
        console.error("Failed to create admin:");
        console.error(error.message);
    }
}

createAdmin();
