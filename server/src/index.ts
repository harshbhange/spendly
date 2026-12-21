import express, { type Request, type Response } from "express";
import { connectDb } from "./config";
import "dotenv/config";
import cookieParser from "cookie-parser";
import authRoute from "./routes/auth.routes";
import cors from "cors";
import transactionRoute from "./routes/transaction.routes";
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true,
    })
);

app.use("/", (_req: Request, res: Response) => res.status(200).json({ success: true }));
app.use("/auth", authRoute);
app.use("/auth", transactionRoute);
const port = Number(process.env.PORT) || 5031;
const server = async () => {
    try {
        await connectDb();
        app.listen(port, () => {
            console.log(`serve is alive http://localhost:${port}`);
            return;
        });
    } catch (error) {
        console.log("serve is stopped");
        console.error(error);
    }
};
server();
