import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import {
    validateCreateTransaction,
    validateUpdateTransaction,
} from "../middleware/validation.middleware";
import {
    createTransactionController,
    getTransactionsController,
    getTransactionByIdController,
    deleteTransactionByIdController,
    updateTransactionByIdController,
} from "../controllers/transaction.controller";
import { getDashboardSummaryController } from "../controllers/dashboard.controller";

const transactionRoute = Router();

transactionRoute.use(authMiddleware);
transactionRoute.post(
    "/transaction/create",
    validateCreateTransaction,
    createTransactionController
);
transactionRoute.get("/transaction/all", getTransactionsController);
transactionRoute.get("/transaction/:id", getTransactionByIdController);
transactionRoute.patch(
    "/transaction/update/:id",
    validateUpdateTransaction,
    updateTransactionByIdController
);
transactionRoute.delete("/transaction/delete/:id", deleteTransactionByIdController);

transactionRoute.get("/dashboard/summary", getDashboardSummaryController);

export default transactionRoute;
