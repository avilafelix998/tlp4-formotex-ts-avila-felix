import jwt from "jsonwebtoken";
import 'dotenv/config'

const JWT_SECRET = process.env.JWT_SECRET 
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN 

export const generateToken = (payload:{}): string => {
  return jwt.sign(payload, String(JWT_SECRET), { expiresIn:'8h' })}

export const verifyToken = (token: string): any => {
  return jwt.verify(token, String(JWT_SECRET));
};
