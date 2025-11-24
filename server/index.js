import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import establishmentRoutes from "./routes/establishments.js";
import reviewRoutes from "./routes/reviews.js";
import userRoutes from "./routes/users.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- CORS (autorise ton front Vercel + dev local)
app.use(
  cors({
    origin: [
      "https://ideal-computing-machine-alpha.vercel.app",
      "http://localhost:5173",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.options("*", cors());

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error(
        "Missing Mongo URI. Set MONGODB_URI or MONGO_URI in Railway."
      );
    }

    await mongoose.connect(mongoURI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

await connectDB(); // important : on attend la connexion DB avant de lancer l'API

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/establishments", establishmentRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/users", userRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ message: "Server is running" });
});

// Listen on Railway port
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
