import "./config/instrument.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from "./controllers/webhooks.js";

dotenv.config(); // Load environment variables

// Initialize Express
const app = express();

//connect to database
await connectDB();

// Middlewares
app.use(cors());
app.use(express.json()); // Default JSON parsing for other routes

// Routes
app.get("/", (req, res) => {
  res.send("API is working");
});
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.post("/webhooks", clerkWebhooks);

// Start Server
const PORT = process.env.PORT || 5000;
Sentry.setupExpressErrorHandler(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
