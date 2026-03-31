import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1]; // 'Bearer tokenstring'

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
    console.log("Decoded token:", decoded); // debug
    req.userId = decoded.id;
    next();
  } catch (err) {
    console.log("Token verification error:", err); // debug
    res.status(401).json({ message: "Invalid token" });
  }
};