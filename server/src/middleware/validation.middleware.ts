import type { Response, Request, NextFunction } from "express";
import {
    createTransactionZodSchema,
    updateTransactionZodSchema,
} from "../schemas/transaction.schema";

const validateCreateTransaction = async (req: Request, res: Response, next: NextFunction) => {
    const result = createTransactionZodSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: result.error.issues,
        });
    }
    req.body = result.data;
    next();
};

const validateUpdateTransaction = async (req: Request, res: Response, next: NextFunction) => {
    const result = updateTransactionZodSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: result.error.issues,
        });
    }
    req.body = result.data;
    next();
};

export { validateCreateTransaction, validateUpdateTransaction };
