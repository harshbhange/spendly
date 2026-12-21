import z from "zod";

const createTransactionZodSchema = z.object({
    title: z.string().trim().min(1, "Title is required"),
    amount: z.number().positive("Amount must be greater than 0"),
    type: z.enum(["INCOME", "EXPENSE"]),
    category: z.string().min(1, "Category is required"),
});
const updateTransactionZodSchema = z.object({
    title: z.string().trim().min(1, "Title is required").optional(),
    amount: z.number().positive("Amount must be greater than 0").optional(),
    type: z.enum(["INCOME", "EXPENSE"]).optional(),
    category: z.string().trim().min(1, "Category is required").optional(),
    description: z.string().trim().optional(),
});

export { createTransactionZodSchema, updateTransactionZodSchema };
