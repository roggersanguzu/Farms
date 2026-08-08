import mongoose from "mongoose";
const { Schema, model, models } = mongoose;
const farmSchema = new Schema(
  {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    description: String,
    location: {
      label: String,
      coordinates: { type: [Number], index: "2dsphere" },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
const workerSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    farm: { type: Schema.Types.ObjectId, ref: "Farm", required: true },
    employeeNumber: { type: String, required: true, unique: true },
    jobTitle: String,
    skills: [String],
    startDate: Date,
    status: {
      type: String,
      enum: ["ACTIVE", "ON_LEAVE", "INACTIVE"],
      default: "ACTIVE",
    },
    wageRate: {
      amount: Number,
      currency: { type: String, default: "SSP" },
      period: { type: String, enum: ["HOURLY", "DAILY", "WEEKLY", "MONTHLY"] },
    },
  },
  { timestamps: true },
);
const productionSchema = new Schema(
  {
    farm: {
      type: Schema.Types.ObjectId,
      ref: "Farm",
      required: true,
      index: true,
    },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    product: { type: Schema.Types.ObjectId, ref: "Product" },
    type: {
      type: String,
      enum: [
        "PLANTING",
        "HARVEST",
        "BIRTH",
        "ACQUISITION",
        "HONEY_HARVEST",
        "LOSS",
        "OTHER",
      ],
      required: true,
    },
    recordedAt: { type: Date, default: Date.now, index: true },
    quantity: Number,
    unit: String,
    batchCode: String,
    notes: String,
    recordedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);
productionSchema.index({ farm: 1, type: 1, recordedAt: -1 });
productionSchema.index({ category: 1, recordedAt: -1 });
const inventorySchema = new Schema(
  {
    name: { type: String, required: true },
    sku: { type: String, unique: true, sparse: true },
    farm: { type: Schema.Types.ObjectId, ref: "Farm", required: true },
    type: {
      type: String,
      enum: ["PRODUCT", "FEED", "SUPPLY", "EQUIPMENT", "PACKAGING"],
      required: true,
    },
    quantity: { type: Number, default: 0 },
    reservedQuantity: { type: Number, default: 0 },
    unit: { type: String, required: true },
    reorderLevel: Number,
    lastMovementAt: Date,
  },
  { timestamps: true },
);
inventorySchema.index({ farm: 1, type: 1 });
inventorySchema.index({ quantity: 1, reorderLevel: 1 });
const attendanceSchema = new Schema(
  {
    worker: {
      type: Schema.Types.ObjectId,
      ref: "Worker",
      required: true,
      index: true,
    },
    date: { type: Date, required: true, index: true },
    clockIn: Date,
    clockOut: Date,
    status: {
      type: String,
      enum: ["PRESENT", "ABSENT", "LEAVE", "SICK"],
      required: true,
    },
    notes: String,
    approvedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);
attendanceSchema.index({ worker: 1, date: 1 }, { unique: true });
const wageSchema = new Schema(
  {
    worker: {
      type: Schema.Types.ObjectId,
      ref: "Worker",
      required: true,
      index: true,
    },
    periodStart: Date,
    periodEnd: Date,
    grossAmount: Number,
    deductions: Number,
    netAmount: Number,
    currency: { type: String, default: "SSP" },
    status: {
      type: String,
      enum: ["DRAFT", "APPROVED", "PAID"],
      default: "DRAFT",
    },
    paidAt: Date,
    approvedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);
wageSchema.index({ worker: 1, periodStart: -1 });
const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    description: String,
    farm: { type: Schema.Types.ObjectId, ref: "Farm", required: true },
    assignedTo: [{ type: Schema.Types.ObjectId, ref: "Worker" }],
    status: {
      type: String,
      enum: ["TODO", "IN_PROGRESS", "DONE", "CANCELLED"],
      default: "TODO",
    },
    priority: {
      type: String,
      enum: ["LOW", "NORMAL", "HIGH"],
      default: "NORMAL",
    },
    dueAt: Date,
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);
export const Farm = models.Farm || model("Farm", farmSchema);
export const Worker = models.Worker || model("Worker", workerSchema);
export const ProductionRecord =
  models.ProductionRecord || model("ProductionRecord", productionSchema);
export const InventoryItem =
  models.InventoryItem || model("InventoryItem", inventorySchema);
export const Attendance =
  models.Attendance || model("Attendance", attendanceSchema);
export const Wage = models.Wage || model("Wage", wageSchema);
export const WorkTask = models.WorkTask || model("WorkTask", taskSchema);
