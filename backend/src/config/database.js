import mongoose from "mongoose";import {env} from "./env.js";
export async function connectDatabase(){mongoose.set("strictQuery",true);mongoose.set("bufferCommands",false);await mongoose.connect(env.mongoUri,{autoIndex:env.nodeEnv!=="production",serverSelectionTimeoutMS:5000});console.info("MongoDB connected")}
export async function disconnectDatabase(){await mongoose.disconnect()}
