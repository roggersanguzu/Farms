import { Router } from "express";
import rateLimit from "express-rate-limit";
import { chat, translate } from "../controllers/agent.controller.js";
import { validate } from "../middleware/validate.js";
import { agentSchema, translateSchema } from "../validation/agent.validation.js";
const router = Router();
router.post(
  "/chat",
  rateLimit({
    windowMs: 60_000,
    limit: 12,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  }),
  validate(agentSchema),
  chat,
);
router.post("/translate",rateLimit({windowMs:60_000,limit:20,standardHeaders:"draft-8",legacyHeaders:false}),validate(translateSchema),translate);
export default router;
