import type { Request, Response } from "express";
import { Transaction } from "../models/transaction/transaction.model";
import mongoose from "mongoose";

export const getDashboardSummaryController = async (req: Request, res: Response) => {
    const userId = req.user?.id;

    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }
    try {
        const summary = await Transaction.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(userId),
                },
            },
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" },
                },
            },
        ]);

        const totalIncome = summary.find((item) => item._id === "INCOME")?.total ?? 0;

        const totalExpenses = summary.find((item) => item._id === "EXPENSE")?.total ?? 0;

        const balance = totalIncome - totalExpenses;

        return res.status(200).json({
            totalIncome,
            totalExpenses,
            balance,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};
