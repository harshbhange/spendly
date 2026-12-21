import { Router } from "express";
import { getUser, logInUser, logoutUser, registerUser } from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const authRoute = Router();

authRoute.post("/register", registerUser);
authRoute.post("/log-in", logInUser);
authRoute.post("/log-out", logoutUser);
authRoute.use(authMiddleware);
authRoute.get("/me", getUser);

export default authRoute;
