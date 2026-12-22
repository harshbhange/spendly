import type { Response, Request } from "express";
import { loginZodSchema, registerZodSchema } from "../schemas/auth.schema";
import { User } from "../models/user/user.model";
import { comparePassword, hashPassword } from "../utils/bcrypt";
import { generateToken } from "../utils/jwt";

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    sameSite: isProduction ? "none" as const : "lax" as const,
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 7,
    secure: isProduction,
};

const registerUser = async (req: Request, res: Response) => {
    const result = registerZodSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid registration data",
            errors: result.error.issues,
        });
    }
    try {
        const existingUser = await User.findOne({
            email: result.data.email,
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered",
            });
        }

        const hashedPassword = await hashPassword(result.data.password);
        const registeredUser = await User.create({
            name: result.data.name,
            email: result.data.email,
            password: hashedPassword,
        });
        const token = generateToken({ userId: registeredUser._id.toString() });
        res.cookie("access_token", token, cookieOptions);
        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            user: {
                _id: registeredUser._id,
                name: registeredUser.name,
                email: registeredUser.email,
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const logInUser = async (req: Request, res: Response) => {
    const result = loginZodSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid login data",
            errors: result.error.issues,
        });
    }

    try {
        const exUser = await User.findOne({
            email: result.data.email,
        });

        if (!exUser) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isPasswordCorrect = await comparePassword(result.data.password, exUser.password);

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }
        const token = generateToken({ userId: exUser._id.toString() });
        res.cookie("access_token", token, cookieOptions);
        return res.status(200).json({
            success: true,
            message: "User Logged In Successfully",
            user: {
                _id: exUser._id,
                email: exUser.email,
                name: exUser.name,
            },
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const logoutUser = (req: Request, res: Response) => {
    res.clearCookie("access_token", cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};

const getUser = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }
    try {
        const user = await User.findOne({ _id: userId });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User Not Found",
            });
        }
        return res.status(200).json({
            success: true,
            user: {
                _id: user._id,
                email: user.email,
                name: user.name,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

export { registerUser, logInUser, logoutUser, getUser };
