import { agentChat, createChat } from "../controllers/chat.controller";
import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware";

const ChatRouter = Router();

ChatRouter.post("/", requireAuth, createChat);
ChatRouter.post("/agent", requireAuth, agentChat);

export default ChatRouter;