import z from "zod"

export const transactionFormSchema = z.object({
  title: z.string().trim().min(1, "Transaction title is required"),

  amount: z.number().min(0.01, "Amount must be greater than zero"),

  type: z.enum(["INCOME", "EXPENSE"]),

  category: z.string().trim().min(1, "Please select a category"),
})
