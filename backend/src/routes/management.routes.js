import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth.js";
import { resourceController } from "../controllers/resource.controller.js";
import { dashboard } from "../controllers/report.controller.js";
import {
  importMedia,
  listMedia,
  uploadSignature,
} from "../controllers/media.controller.js";
import {
  createStaff,
  listBuyers,
  listStaff,
  setBuyerStatus,
  setStaffStatus,
} from "../controllers/user.controller.js";
import { validate } from "../middleware/validate.js";
import { mediaImportSchema } from "../validation/media.validation.js";
import {
  staffSchema,
  staffStatusSchema,
} from "../validation/staff.validation.js";
import { Category, Customer, Invoice, Order, Payment, Product } from "../models/commerce.js";
import {
  Attendance,
  Farm,
  InventoryItem,
  ProductionRecord,
  Wage,
  Worker,
  WorkTask,
} from "../models/operations.js";
import { ContentBlock, Inquiry, Notification, Setting } from "../models/system.js";
const router = Router();
router.use(authenticate);
router.get("/reports/dashboard", authorize("MANAGER"), dashboard);
router.get("/media", authorize("MANAGER"), listMedia);
router.post("/media/signature", authorize("MANAGER"), uploadSignature);
router.post(
  "/media/import",
  authorize("MANAGER"),
  validate(mediaImportSchema),
  importMedia,
);
router.get("/staff-accounts", authorize("MANAGER"), listStaff);
router.post(
  "/staff-accounts",
  authorize("MANAGER"),
  validate(staffSchema),
  createStaff,
);
router.patch(
  "/staff-accounts/:id/status",
  authorize("MANAGER"),
  validate(staffStatusSchema),
  setStaffStatus,
);
router.get("/buyer-accounts", authorize("MANAGER"), listBuyers);
router.patch("/buyer-accounts/:id/status", authorize("MANAGER"), validate(staffStatusSchema), setBuyerStatus);
const resources = {
  categories: Category,
  products: Product,
  customers: Customer,
  orders: { model: Order, populate: "buyer customer" },
  payments: Payment,
  invoices: Invoice,
  farms: Farm,
  inventory: InventoryItem,
  production: ProductionRecord,
  workers: Worker,
  attendance: Attendance,
  wages: Wage,
  tasks: WorkTask,
  notifications: Notification,
  content: ContentBlock,
  inquiries: Inquiry,
  settings: Setting,
};
for (const [path, config] of Object.entries(resources)) {
  const configured = typeof config === "object" && Object.hasOwn(config, "model");
  const Model = configured ? config.model : config;
  const c = resourceController(Model, { populate: configured ? config.populate || "" : "" });
  router.get(`/${path}`, authorize("MANAGER"), c.list);
  router.get(`/${path}/:id`, authorize("MANAGER"), c.get);
  router.post(`/${path}`, authorize("MANAGER"), c.create);
  router.patch(`/${path}/:id`, authorize("MANAGER"), c.update);
  router.delete(`/${path}/:id`, authorize("MANAGER"), c.remove);
}
export default router;
