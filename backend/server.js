import "./config/instrument.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from "./controllers/webhooks.js";

import companyRoutes from "./routes/companyRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import connectCloudinary from "./config/cloudinary.js";

import { clerkMiddleware } from "@clerk/express";

dotenv.config(); // Load environment variables

// Initialize Express
const app = express();

//connect to database
await connectDB();
await connectCloudinary();

// Middlewares
app.use(cors());
app.use(express.json()); // Default JSON parsing for other routes
app.use(clerkMiddleware());

// Routes
app.get("/", (req, res) => {
  res.send("API is working");
});
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.post("/webhooks", clerkWebhooks);

//company routes
app.use("/api/company", companyRoutes);

//job routes
app.use("/api/jobs", jobRoutes);

// user routes
app.use("/api/users", userRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
Sentry.setupExpressErrorHandler(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
