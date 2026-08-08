import fs from "node:fs";
import path from "node:path";

const frontendPath=path.join(process.cwd(),".env.local");
const backendPath=path.join(process.cwd(),"backend",".env");
const privateKeys=new Set(["MONGODB_URI","CLOUDINARY_API_KEY","CLOUDINARY_API_SECRET","APP_ROUTER_API_KEY","APP_ROUTER_API_URL","SUPERADMIN_EMAIL","SUPERADMIN_INITIAL_PASSWORD","OPENAI_API_KEY","OPENAI_MODEL","WHATSAPP_PHONE_NUMBER"]);
function parse(text){const map=new Map();for(const line of text.split(/\r?\n/)){const match=line.match(/^([A-Z][A-Z0-9_]*)=(.*)$/);if(match)map.set(match[1],match[2])}return map}
function setValue(text,key,value){const line=new RegExp(`^${key}=.*$`,`m`);return line.test(text)?text.replace(line,`${key}=${value}`):`${text.trimEnd()}\n${key}=${value}\n`}

const frontendText=fs.readFileSync(frontendPath,"utf8");
const incoming=parse(frontendText);
let updatedBackend=fs.readFileSync(backendPath,"utf8");
for(const key of privateKeys){const value=incoming.get(key);if(value)updatedBackend=setValue(updatedBackend,key,value)}
const publicCloud=incoming.get("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME");
if(publicCloud)updatedBackend=setValue(updatedBackend,"CLOUDINARY_CLOUD_NAME",publicCloud);
const safeFrontend=frontendText.split(/\r?\n/).filter(line=>{const match=line.match(/^([A-Z][A-Z0-9_]*)=/);return !match||!privateKeys.has(match[1])}).join("\n");
fs.writeFileSync(backendPath,updatedBackend);
fs.writeFileSync(frontendPath,safeFrontend.trimEnd()+"\n");
console.log("Private environment values moved to backend/.env; values were not printed.");
