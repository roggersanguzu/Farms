import {AppError,asyncHandler} from "../utils/errors.js";
function normalize(Model,input){const payload={...input};if(Model.modelName==="Product"&&payload.imageUrl){payload.images=[{url:payload.imageUrl,alt:payload.name||"Yasin Farms product"}];delete payload.imageUrl}return payload}
export const resourceController=(Model,{populate=""}={})=>({
  list:asyncHandler(async(req,res)=>{const page=Math.max(Number(req.query.page)||1,1);const limit=Math.min(Math.max(Number(req.query.limit)||25,1),100);const [items,total]=await Promise.all([Model.find({}).populate(populate).sort({createdAt:-1}).skip((page-1)*limit).limit(limit),Model.countDocuments()]);res.json({success:true,data:items,meta:{page,limit,total,pages:Math.ceil(total/limit)}})}),
  get:asyncHandler(async(req,res)=>{const item=await Model.findById(req.params.id).populate(populate);if(!item)throw new AppError("Record not found",404);res.json({success:true,data:item})}),
  create:asyncHandler(async(req,res)=>{const payload=normalize(Model,req.body);for(const field of ["recordedBy","createdBy","updatedBy","approvedBy"]){if(Model.schema.path(field)&&!payload[field])payload[field]=req.user.id}const item=await Model.create(payload);res.status(201).json({success:true,data:item})}),
  update:asyncHandler(async(req,res)=>{const payload=normalize(Model,req.body);if(Model.schema.path("updatedBy"))payload.updatedBy=req.user.id;const item=await Model.findByIdAndUpdate(req.params.id,payload,{new:true,runValidators:true});if(!item)throw new AppError("Record not found",404);res.json({success:true,data:item})}),
  remove:asyncHandler(async(req,res)=>{const item=await Model.findByIdAndDelete(req.params.id);if(!item)throw new AppError("Record not found",404);res.status(204).end()}),
});
