import type { Response, Request } from "express";
import { Transaction } from "../models/transaction/transaction.model";

const createTransactionController = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }
    const { title, amount, type, category } = req.body;
    try {
        const newTransaction = await Transaction.create({
            title,
            amount,
            type,
            category,
            userId,
        });
        return res.status(201).json({
            success: true,
            message: "Transaction Created",
            transaction: newTransaction,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const getTransactionsController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = req.user?.id;
        const { type, search } = req.query;

        const filter: any = { userId };

        // Filter by transaction type
        if (type === "INCOME" || type === "EXPENSE") {
            filter.type = type;
        } else if (type !== undefined) {
            return res.status(400).json({
                message: "Invalid transaction type",
            });
        }

        // Search by transaction title
        if (search && typeof search === "string") {
            const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.title = {
                $regex: escapedSearch,
                $options: "i",
            };
        }

        // Fetch transactions
        const transactions = await Transaction.find(filter).sort({
            date: -1,
        });

        return res.status(200).json({
            transactions,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

const getTransactionByIdController = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    const transactionId = req.params.id;
    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }

    if (!transactionId) {
        return res.status(400).json({
            success: false,
            message: "Transaction ID is required",
        });
    }
    try {
        const transaction = await Transaction.findOne({
            _id: transactionId,
            userId,
        });
        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found",
                success: false,
            });
        }
        return res.status(200).json({
            message: "Transaction found successfully",
            success: true,
            transaction,
        });
    } catch (error) {
        console.error("Get transactions error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const updateTransactionByIdController = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    const transactionId = req.params.id;
    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }

    if (!transactionId) {
        return res.status(400).json({
            success: false,
            message: "Transaction ID is required",
        });
    }

    const { title, amount, type, category } = req.body;

    try {
        const updatedTransaction = await Transaction.findOneAndUpdate(
            { _id: transactionId, userId },
            { title, amount, type, category },
            { returnDocument: "after", runValidators: true }
        );

        if (!updatedTransaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Transaction Updated",
            transaction: updatedTransaction,
        });
    } catch (error) {
        console.error("Update transaction error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const deleteTransactionByIdController = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    const transactionId = req.params.id;
    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }

    if (!transactionId) {
        return res.status(400).json({
            success: false,
            message: "Transaction ID is required",
        });
    }

    try {
        const deletedTransaction = await Transaction.findOneAndDelete({
            _id: transactionId,
            userId,
        });

        if (!deletedTransaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Transaction Deleted",
            transaction: deletedTransaction,
        });
    } catch (error) {
        console.error("Update transaction error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

export {
    createTransactionController,
    getTransactionsController,
    getTransactionByIdController,
    updateTransactionByIdController,
    deleteTransactionByIdController,
};
