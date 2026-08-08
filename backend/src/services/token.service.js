import jwt from "jsonwebtoken";import crypto from "node:crypto";import {env} from "../config/env.js";
export function createTokens(user){const payload={sub:user.id,role:user.role};return {accessToken:jwt.sign(payload,env.jwtAccessSecret,{expiresIn:env.jwtAccessExpiresIn}),refreshToken:jwt.sign(payload,env.jwtRefreshSecret,{expiresIn:env.jwtRefreshExpiresIn})}}
export const hashToken=(token)=>crypto.createHash("sha256").update(token).digest("hex");
export const verifyRefreshToken=(token)=>jwt.verify(token,env.jwtRefreshSecret);
