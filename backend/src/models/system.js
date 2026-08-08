import mongoose from "mongoose";
const { Schema, model, models } = mongoose;
const notificationSchema = new Schema(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    link: String,
    readAt: Date,
  },
  { timestamps: true },
);
const contentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    title: String,
    body: String,
    media: [{ url: String, publicId: String, alt: String }],
    data: Schema.Types.Mixed,
    published: { type: Boolean, default: false },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);
const auditSchema = new Schema(
  {
    actor: { type: Schema.Types.ObjectId, ref: "User" },
    action: { type: String, required: true },
    entityType: String,
    entityId: Schema.Types.ObjectId,
    ip: String,
    userAgent: String,
    changes: Schema.Types.Mixed,
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);
auditSchema.index({ createdAt: -1 });
const inquirySchema = new Schema({name:{type:String,required:true,trim:true},contact:{type:String,required:true,trim:true},business:String,category:{type:String,enum:["Pineapples","Animals","Honey","Mixed enquiry","General"]},message:{type:String,required:true,trim:true},status:{type:String,enum:["NEW","IN_PROGRESS","RESOLVED","ARCHIVED"],default:"NEW",index:true},source:{type:String,default:"WEBSITE"}},{timestamps:true});
inquirySchema.index({status:1,createdAt:-1});
const settingSchema = new Schema({key:{type:String,required:true,unique:true,trim:true},value:Schema.Types.Mixed,description:String,updatedBy:{type:Schema.Types.ObjectId,ref:"User"}},{timestamps:true});
export const Notification =
  models.Notification || model("Notification", notificationSchema);
export const ContentBlock =
  models.ContentBlock || model("ContentBlock", contentSchema);
export const AuditLog = models.AuditLog || model("AuditLog", auditSchema);
export const Inquiry = models.Inquiry || model("Inquiry", inquirySchema);
export const Setting = models.Setting || model("Setting", settingSchema);
