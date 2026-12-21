import jwt from "jsonwebtoken";

type TokenPayload = {
    userId: string;
};

const JWT_SECRET = process.env.JWT_SECRET_KEY;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET_KEY is missing from environment variables");
}

const generateToken = (data: TokenPayload): string => {
    return jwt.sign(data, JWT_SECRET, {
        expiresIn: "7d",
    });
};

const verifyToken = (token: string): TokenPayload => {
    const result = jwt.verify(token, JWT_SECRET);

    if (typeof result === "string" || typeof result.userId !== "string") {
        throw new Error("Invalid token payload");
    }

    return { userId: result.userId };
};

export { generateToken, verifyToken };
