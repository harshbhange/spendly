import type { Response, Request, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { User } from "../models/user/user.model";

const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.access_token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token not found",
            });
        }

        let jwtPayLoad;

        try {
            jwtPayLoad = verifyToken(token);
        } catch {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token",
            });
        }

        const isUserValid = await User.findById(jwtPayLoad.userId);

        if (!isUserValid) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }

        req.user = {
            id: isUserValid._id.toString(),
        };

        next();
    } catch (error) {
        console.error("Authentication error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

export { authMiddleware };
