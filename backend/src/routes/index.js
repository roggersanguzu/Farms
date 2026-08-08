import { Router } from "express";
import authRoutes from "./auth.routes.js";
import productRoutes from "./product.routes.js";
import managementRoutes from "./management.routes.js";
import agentRoutes from "./agent.routes.js";
import orderRoutes from "./order.routes.js";
import workerRoutes from "./worker.routes.js";
import inquiryRoutes from "./inquiry.routes.js";
import buyerRoutes from "./buyer.routes.js";
const router = Router();
router.get("/health", (_req, res) =>
  res.json({
    success: true,
    data: {
      service: "yasin-farms-api",
      status: "healthy",
      timestamp: new Date().toISOString(),
    },
  }),
);
router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);
router.use("/worker", workerRoutes);
router.use("/inquiries", inquiryRoutes);
router.use("/buyer", buyerRoutes);
router.use("/management", managementRoutes);
router.use("/agent", agentRoutes);
export default router;
