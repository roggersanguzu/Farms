import mongoose from "mongoose";
const { Schema, model, models } = mongoose;
const mediaSchema = new Schema(
  { url: { type: String, required: true }, publicId: String, alt: String },
  { _id: false },
);
const addressSchema = new Schema(
  {
    label: String,
    line1: String,
    line2: String,
    city: String,
    region: String,
    country: String,
    postalCode: String,
  },
  { _id: false },
);
const categorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: String,
    image: mediaSchema,
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);
const productSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    sku: { type: String, unique: true, sparse: true },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },
    description: String,
    images: [mediaSchema],
    status: {
      type: String,
      enum: ["DRAFT", "ACTIVE", "SEASONAL", "UNAVAILABLE"],
      default: "DRAFT",
      index: true,
    },
    unit: { type: String, required: true },
    price: {
      amount: Number,
      currency: { type: String, default: "SSP" },
      onRequest: { type: Boolean, default: true },
    },
    minimumOrderQuantity: { type: Number, default: 1 },
    attributes: { type: Map, of: String },
    inventoryItem: { type: Schema.Types.ObjectId, ref: "InventoryItem" },
    featured: { type: Boolean, default: false },
    publishedAt: Date,
  },
  { timestamps: true },
);
productSchema.index({ name: "text", description: "text", slug: "text" });
productSchema.index({ category: 1, status: 1, featured: -1 });
const customerSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      unique: true,
      sparse: true,
    },
    type: {
      type: String,
      enum: ["INDIVIDUAL", "BUSINESS"],
      default: "INDIVIDUAL",
    },
    name: { type: String, required: true },
    businessName: String,
    email: String,
    phone: String,
    addresses: [addressSchema],
    notes: String,
  },
  { timestamps: true },
);
const orderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customer: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    buyer: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        productSlug: String,
        name: { type: String, required: true },
        quantity: { type: Number, min: 0.001, required: true },
        unit: String,
        unitPrice: Number,
        total: Number,
      },
    ],
    status: {
      type: String,
      enum: [
        "PENDING",
        "QUOTED",
        "CONFIRMED",
        "PROCESSING",
        "READY",
        "DISPATCHED",
        "IN_TRANSIT",
        "DELIVERED",
        "COMPLETED",
        "CANCELLED",
      ],
      default: "PENDING",
      index: true,
    },
    statusHistory: [
      {
        status: String,
        changedAt: { type: Date, default: Date.now },
        changedBy: { type: Schema.Types.ObjectId, ref: "User" },
        note: String,
      },
    ],
    paymentMethod: {
      type: String,
      enum: ["PAY_ON_DELIVERY", "BANK_TRANSFER", "MOBILE_MONEY", "OTHER"],
      default: "PAY_ON_DELIVERY",
    },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "VERIFIED", "PAID", "FAILED", "REFUNDED"],
      default: "PENDING",
    },
    subtotal: Number,
    discount: Number,
    total: Number,
    currency: { type: String, default: "SSP" },
    deliveryAddress: addressSchema,
    requestedDate: Date,
    notes: String,
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);
orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ buyer: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
const paymentSchema = new Schema(
  {
    order: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    reference: { type: String, unique: true, sparse: true },
    provider: String,
    method: String,
    amount: { type: Number, required: true },
    currency: { type: String, default: "SSP" },
    status: {
      type: String,
      enum: ["PENDING", "COMPLETED", "FAILED", "REFUNDED"],
      default: "PENDING",
    },
    paidAt: Date,
    metadata: Schema.Types.Mixed,
  },
  { timestamps: true },
);
paymentSchema.index({ status: 1, createdAt: -1 });
const invoiceSchema = new Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    order: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    customer: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    status: {
      type: String,
      enum: ["DRAFT", "ISSUED", "PAID", "VOID", "OVERDUE"],
      default: "DRAFT",
    },
    issuedAt: Date,
    dueAt: Date,
    subtotal: Number,
    tax: Number,
    total: Number,
    currency: { type: String, default: "SSP" },
    pdf: mediaSchema,
  },
  { timestamps: true },
);
export const Category = models.Category || model("Category", categorySchema);
export const Product = models.Product || model("Product", productSchema);
export const Customer = models.Customer || model("Customer", customerSchema);
export const Order = models.Order || model("Order", orderSchema);
export const Payment = models.Payment || model("Payment", paymentSchema);
export const Invoice = models.Invoice || model("Invoice", invoiceSchema);
