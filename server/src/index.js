import dotenv from "dotenv";

// load .env file
dotenv.config();

import http from "http";
import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import { connectDB } from "./config/db.js";
import routes from "./routes/index.js";
import { setupSocket } from "./socket/index.js";
import Room from "./models/Room.js";

if (!process.env.JWT_SECRET || !process.env.MONGO_URI)
  throw new Error("Set MONGO_URI and JWT_SECRET in server/.env");

const app = express();
const origin = process.env.CLIENT_URL || "http://localhost:5173";
app.use(cors({ origin }));
app.use(express.json({ limit: "10kb" }));
app.use("/api", routes);
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: "Something went wrong. Try again." });
});

const server = http.createServer(app);
setupSocket(new Server(server, { cors: { origin } }));

await connectDB();
await Room.updateOne({ name: "General" }, {}, { upsert: true });
const port = process.env.PORT || 5000;
server.listen(port, () => console.log(`Server running on port ${port}`));
