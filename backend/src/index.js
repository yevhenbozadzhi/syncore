import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth/authRoutes.js";
import { connectDB } from "./db/mongo.js";
import accountRoutes from "./routes/account/accountRoutes.js";
import transactionsRoutes from "./routes/transactions/transactionsRoutes.js";
import beneficiariesRoutes from "./routes/beneficiaries/beneficiariesRoutes.js";
import notificationsRoutes from "./routes/notifications/notificationRoutes.js";
import cardRoutes from "./routes/card/cardRoutes.js";
import sessionsRoutes from "./routes/sessions/sessionsRoutes.js";
import meRoutes from "./routes/me/meRoutes.js";
import cors from "cors";
import { createServer } from "http";
import { initSocket } from "./socket/socket.js";
import multerRoutes from "./routes/multer/multerRoutes.js";
import chatRoutes from "./routes/chat/chatRoutes.js";
dotenv.config();

const app = express();
const port = process.env.PORT ?? 3001;
app.use(express.json());
connectDB();
const httpServer = createServer(app);
initSocket(httpServer);
app.use(cors({ origin: "http://localhost:3000" }));
app.use("/uploads", express.static("uploads"));
app.get("/", (req, res) => {
  res.send("Hello!");
});

app.use("/api/auth", authRoutes);
app.use("/api/account", accountRoutes);
app.use("/api/transactions", transactionsRoutes);
app.use("/api/beneficiaries", beneficiariesRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/card", cardRoutes);
app.use("/api/sessions", sessionsRoutes);
app.use("/api/me", meRoutes);
app.use("/api/multer", multerRoutes);
app.use("/api/chat", chatRoutes);
httpServer.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

export default app;
